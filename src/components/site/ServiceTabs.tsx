"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bot, Cloud, Globe, Boxes, Smartphone, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/works";

const icons = [Globe, Smartphone, Bot, Boxes, Cloud];

// Services as an interactive list: hover/tap a row on the left, the detail panel swaps on the right.
export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const s = services[active];
  const Icon = icons[active];
  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 flex flex-col">
        {services.map((sv, i) => {
          const I = icons[i];
          const on = i === active;
          return (
            <button
              key={sv.slug}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative flex items-center gap-4 px-5 py-5 rounded-2xl text-left transition-colors ${
                on ? "text-white" : "text-white/45 hover:text-white/80"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="svc-pill"
                  className="absolute inset-0 rounded-2xl bg-white/[0.05] border border-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative font-mono text-xs text-white/35">0{i + 1}</span>
              <I className={`relative w-5 h-5 ${on ? "text-accent-orange" : ""}`} />
              <span className="relative font-display text-2xl sm:text-3xl tracking-tight">{sv.title}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 glass-panel p-8 sm:p-10 relative overflow-hidden min-h-[380px]">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent-orange/15 blur-3xl pointer-events-none" />
        <AnimatePresence mode="wait">
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative flex flex-col gap-6 h-full"
          >
            <div className="w-14 h-14 rounded-2xl grid place-items-center bg-gradient-to-br from-accent-orange to-[#ff9a4d] text-black shadow-[0_10px_40px_-10px_rgba(255,107,0,0.8)]">
              <Icon className="w-7 h-7" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-white tracking-tight">{s.title}</h3>
            <p className="text-white/65 text-lg leading-relaxed max-w-xl">{s.desc}</p>
            <ul className="grid sm:grid-cols-3 gap-3">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-white/80 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-3">
                  <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
              <span className="font-mono text-xs text-white/50">
                <span className="text-accent-orange">PROOF →</span> {s.proof}
              </span>
              <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-accent-orange transition-colors">
                Explore {s.short} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
