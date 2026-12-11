"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

// Card with a border light and glow that follow the cursor, plus a slight 3D tilt.
export default function Spotlight({
  children,
  className = "",
  color = "#ff6b00",
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt && e.pointerType === "mouse") {
      const rx = ((y / r.height) - 0.5) * -5;
      const ry = ((x / r.width) - 0.5) * 6;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spotlight transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ "--spot": color } as CSSProperties}
    >
      {children}
    </div>
  );
}
