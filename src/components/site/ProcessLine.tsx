"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { t: "Discover", d: "A free 30-minute call. We map your goal, users and budget, then send a written scope with a fixed quote.", time: "Day 1–3" },
  { t: "Design", d: "Clickable Figma prototype of the key screens. You see and test the product before a line of code.", time: "Week 1–2" },
  { t: "Build", d: "Weekly sprints with a live staging link. You watch progress every Friday, not at the end.", time: "Week 2–8" },
  { t: "Launch & grow", d: "Store and cloud launch, monitoring, and 30 days of free support. Then we iterate with real usage data.", time: "Ongoing" },
];

// Vertical timeline whose glowing line fills as you scroll through it.
export default function ProcessLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative pl-10 sm:pl-16">
      <div className="absolute left-3 sm:left-6 top-2 bottom-2 w-px bg-white/10" />
      <motion.div style={{ height: h }} className="absolute left-3 sm:left-6 top-2 w-px bg-gradient-to-b from-accent-orange via-[#ffb37a] to-accent-purple shadow-[0_0_20px_2px_rgba(255,107,0,0.6)]" />
      <div className="flex flex-col gap-14">
        {steps.map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative"
          >
            <span className="absolute -left-[2.35rem] sm:-left-[3.15rem] top-1 w-5 h-5 rounded-full border-2 border-accent-orange bg-ink grid place-items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-orange" />
            </span>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-xs text-accent-orange">0{i + 1}</span>
              <h3 className="font-display text-2xl sm:text-3xl text-white tracking-tight">{s.t}</h3>
              <span className="font-mono text-xs text-white/40">{s.time}</span>
            </div>
            <p className="mt-3 text-white/60 leading-relaxed max-w-xl">{s.d}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
