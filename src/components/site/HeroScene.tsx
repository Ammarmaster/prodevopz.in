"use client";

// three.js scenes are built once with random seeds and mutated every frame by
// design (uniforms, attributes), which these React Compiler rules flag.
/* eslint-disable react-hooks/purity, react-hooks/immutability */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Hero: thousands of glowing particles that flow from one shape to the next:
// globe → </> → smartphone → cloud knot. The shapes say what we build
// (web, code, mobile, cloud). Particles scatter away from the cursor.
// All motion runs in a GPU shader, so it stays smooth with ~14k points.

const SHAPE_HOLD = 3.2; // seconds a shape rests
const MORPH = 2.2; // seconds a morph takes

// ---------- shape samplers: each returns `n` xyz points ----------

function sphere(n: number) {
  const out = new Float32Array(n * 3);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = g * i;
    // most points on the shell, some inside, so it reads as a solid glowing globe
    const k = i % 5 === 0 ? 0.55 + Math.random() * 0.4 : 1;
    out.set([Math.cos(t) * r * 1.7 * k, y * 1.7 * k, Math.sin(t) * r * 1.7 * k], i * 3);
  }
  return out;
}

// Draws text on a 2D canvas and samples its filled pixels.
function glyph(n: number, text: string, width: number) {
  const W = 512, H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 190px Inter, system-ui, sans-serif";
  ctx.fillText(text, W / 2, H / 2 + 8);
  const data = ctx.getImageData(0, 0, W, H).data;
  const px: number[] = [];
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 128) px.push(x, y);
  const out = new Float32Array(n * 3);
  const s = width / W;
  for (let i = 0; i < n; i++) {
    const j = Math.floor(Math.random() * (px.length / 2)) * 2;
    out.set(
      [(px[j] - W / 2 + Math.random() * 2) * s, -(px[j + 1] - H / 2 + Math.random() * 2) * s, (Math.random() - 0.5) * 0.35],
      i * 3
    );
  }
  return out;
}

function phone(n: number) {
  const out = new Float32Array(n * 3);
  const w = 1.5, h = 3;
  for (let i = 0; i < n; i++) {
    let x: number, y: number;
    const p = Math.random();
    if (p < 0.45) {
      // outline
      let d = Math.random() * 2 * (w + h);
      if (d < w) { x = -w / 2 + d; y = h / 2; }
      else if ((d -= w) < h) { x = w / 2; y = h / 2 - d; }
      else if ((d -= h) < w) { x = w / 2 - d; y = -h / 2; }
      else { d -= w; x = -w / 2; y = -h / 2 + d; }
    } else if (p < 0.9) {
      // 3×4 grid of app tiles
      const col = Math.floor(Math.random() * 3), row = Math.floor(Math.random() * 4);
      x = -0.45 + col * 0.45 + (Math.random() - 0.5) * 0.28;
      y = 0.95 - row * 0.5 + (Math.random() - 0.5) * 0.28;
    } else {
      // notch and home bar
      x = (Math.random() - 0.5) * 0.4;
      y = Math.random() < 0.5 ? 1.32 : -1.32;
    }
    out.set([x, y, (Math.random() - 0.5) * 0.12], i * 3);
  }
  return out;
}

function knot(n: number) {
  const out = new Float32Array(n * 3);
  const geo = new THREE.TorusKnotGeometry(1.05, 0.32, 300, 24, 2, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < n; i++) {
    const j = Math.floor(Math.random() * pos.count);
    out.set([pos.getX(j), pos.getY(j), pos.getZ(j)], i * 3);
  }
  geo.dispose();
  return out;
}

// ---------- shaders ----------

const vert = /* glsl */ `
  uniform float uTime;
  uniform float uMix;
  uniform vec2 uMouse;
  uniform float uPixel;
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aRand;
  varying float vRand;
  varying float vDepth;

  float ease(float t) { return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }

  void main() {
    // each particle sets off a little after its neighbour: the morph flows
    float m = ease(clamp((uMix - aRand * .35) / .65, 0., 1.));
    vec3 p = mix(aFrom, aTo, m);
    // mid-morph the points burst outward, then settle into the new shape
    p += normalize(p + .0001) * sin(m * 3.14159) * (.6 + aRand * .9);
    // idle drift
    p += vec3(sin(uTime * .7 + aRand * 40.), cos(uTime * .6 + aRand * 30.), sin(uTime * .5 + aRand * 20.)) * .025;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    // push away from the cursor
    vec2 d = mv.xy - uMouse;
    float f = smoothstep(1.3, 0., length(d));
    mv.xy += normalize(d + .0001) * f * .55;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPixel * (2.2 + aRand * 3.4) * (6.5 / -mv.z);
    vRand = aRand;
    vDepth = clamp((-mv.z - 5.) / 4., 0., 1.);
  }
`;

const frag = /* glsl */ `
  varying float vRand;
  varying float vDepth;
  void main() {
    float d = length(gl_PointCoord - .5);
    if (d > .5) discard;
    float a = smoothstep(.5, 0., d);
    vec3 orange = vec3(1., .42, .0);
    vec3 peach = vec3(1., .84, .7);
    vec3 violet = vec3(.55, .36, .96);
    vec3 c = mix(orange, violet, smoothstep(.6, 1., vRand));
    c = mix(c, peach, step(vRand, .12));
    // bright core + soft halo per point
    float core = smoothstep(.22, 0., d);
    gl_FragColor = vec4(c + core * .35, (a * .55 + core * .6) * (1. - vDepth * .55));
  }
`;

function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const { size, viewport, camera } = useThree();

  const { shapes, geometry, material } = useMemo(() => {
    const shapes = [sphere(count), glyph(count, "</>", 4.0), phone(count), knot(count)];
    const geometry = new THREE.BufferGeometry();
    const rand = new Float32Array(count).map(() => Math.random());
    geometry.setAttribute("position", new THREE.BufferAttribute(shapes[0].slice(), 3));
    geometry.setAttribute("aFrom", new THREE.BufferAttribute(shapes[0], 3));
    geometry.setAttribute("aTo", new THREE.BufferAttribute(shapes[1], 3));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    const material = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMix: { value: 0 },
        uMouse: { value: new THREE.Vector2(99, 99) },
        uPixel: { value: 1 },
      },
    });
    return { shapes, geometry, material };
  }, [count]);

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  // timeline: aFrom is the resting shape; after SHAPE_HOLD it morphs into aTo
  const tl = useRef({ from: 0, to: 1, t: 0 });
  const mouse = useRef(new THREE.Vector2(99, 99));
  const target = useMemo(() => new THREE.Vector2(), []);

  useFrame((s, dt) => {
    const u = material.uniforms;
    u.uTime.value += dt;
    u.uPixel.value = Math.min(window.devicePixelRatio, 2) * (size.width < 768 ? 0.8 : 1);

    const st = tl.current;
    st.t += Math.min(dt, 0.1);
    if (st.t > SHAPE_HOLD + MORPH) {
      st.t = 0;
      st.from = st.to;
      st.to = (st.to + 1) % shapes.length;
      geometry.setAttribute("aFrom", new THREE.BufferAttribute(shapes[st.from], 3));
      geometry.setAttribute("aTo", new THREE.BufferAttribute(shapes[st.to], 3));
    }
    u.uMix.value = THREE.MathUtils.clamp((st.t - SHAPE_HOLD) / MORPH, 0, 1);

    // cursor position on the particle plane, eased
    const vp = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
    target.set((s.pointer.x * vp.width) / 2, (s.pointer.y * vp.height) / 2);
    mouse.current.lerp(target, 0.12);
    u.uMouse.value.copy(mouse.current);

    if (points.current) {
      points.current.rotation.y += dt * 0.12;
      points.current.rotation.x = THREE.MathUtils.lerp(points.current.rotation.x, -s.pointer.y * 0.25, 0.04);
    }
  });

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} scale={0.82} />;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Client-only component (loaded with ssr: false), so window is available here.
  const [small] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, small ? 9 : 7], fov: 40 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Particles count={small ? 6000 : 14000} />
      </Canvas>
    </div>
  );
}
