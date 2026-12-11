import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Terminal } from "lucide-react";
import Spotlight from "./Spotlight";
import ProductVisual from "./ProductVisual";
import PlayBadge from "./PlayBadge";
import type { Work } from "@/lib/works";

// Cards for the work grid, shared by the home page and /portfolio.

export function FlagshipCard({ w }: { w: Work }) {
  return (
    <Spotlight color={w.accent} className="group glass-card !transform-none p-6 sm:p-8 flex flex-col gap-6 h-full overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          {w.icon ? (
            <Image src={w.icon} alt={`${w.name} app icon`} width={56} height={56} className="rounded-2xl ring-1 ring-white/10" />
          ) : (
            <span className="w-14 h-14 rounded-2xl grid place-items-center font-mono font-bold text-black" style={{ background: w.accent }}>{w.glyph}</span>
          )}
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">{w.name}</h3>
            <p className="text-sm text-white/45">{w.category}</p>
          </div>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1.5 text-xs text-green-400 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20">
          <span className="pulse-dot !w-1.5 !h-1.5" /> {w.status}
        </span>
      </div>

      <div className="relative rounded-2xl bg-black/30 border border-white/[0.05] p-4 sm:p-5 min-h-[220px] flex items-center">
        <div className="absolute inset-0 rounded-2xl opacity-40 pointer-events-none" style={{ background: `radial-gradient(circle at 70% 20%, ${w.accent}33, transparent 60%)` }} />
        <div className="relative w-full"><ProductVisual slug={w.slug} /></div>
      </div>

      <p className="text-white/70 text-lg leading-snug">{w.tagline}</p>

      <div className="flex flex-wrap gap-2">
        {w.highlights.map((h) => (
          <span key={h} className="inline-flex items-center gap-1.5 text-xs text-white/70 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <Check className="w-3 h-3" style={{ color: w.accent }} /> {h}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/[0.06]">
        {w.playStore ? (
          <PlayBadge href={w.playStore} size="sm" />
        ) : (
          <span className="font-mono text-[11px] text-white/40">{w.tech.join(" · ")}</span>
        )}
        <Link href={w.href ?? w.external!} target={w.href ? undefined : "_blank"} className="inline-flex items-center gap-1 text-sm font-semibold text-white group-hover:text-accent-orange transition-colors">
          {w.href ? "Case study" : w.externalLabel} <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </Spotlight>
  );
}

export function OpenSourceCard({ w }: { w: Work }) {
  return (
    <Spotlight color={w.accent} className="group glass-card !transform-none p-6 sm:p-7 h-full flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs text-white/60 font-mono"><Terminal className="w-4 h-4" style={{ color: w.accent }} /> open source · npm</span>
        <a href={w.external} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 hover:text-white inline-flex items-center gap-1">npm <ArrowUpRight className="w-3.5 h-3.5" /></a>
      </div>
      <div className="rounded-xl bg-black/50 border border-white/[0.06] p-4 font-mono text-sm">
        <p className="text-white/40">$ <span className="text-white">{w.externalLabel}</span></p>
        <p className="mt-1" style={{ color: w.accent }}>✓ {w.highlights.join("  ·  ")}</p>
      </div>
      <div>
        <h3 className="font-display text-2xl font-semibold text-white">{w.name}</h3>
        <p className="text-white/55 mt-1">{w.tagline}</p>
      </div>
    </Spotlight>
  );
}

export function LabCard({ w }: { w: Work }) {
  return (
    <Spotlight color={w.accent} className="glass-card !transform-none p-5 h-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="w-11 h-11 rounded-xl grid place-items-center font-mono text-xs font-bold text-black" style={{ background: w.accent }}>{w.glyph}</span>
        <span className={`text-[11px] px-2 py-0.5 rounded-full border ${w.status === "In production" ? "text-green-400 border-green-500/25 bg-green-500/10" : "text-amber-300 border-amber-400/25 bg-amber-400/10"}`}>{w.status}</span>
      </div>
      <div>
        <h4 className="font-display text-xl font-semibold text-white">{w.name}</h4>
        <p className="text-sm text-white/55 mt-1 leading-relaxed">{w.tagline}</p>
      </div>
      <p className="mt-auto font-mono text-[11px] text-white/35">{w.tech.join(" · ")}</p>
    </Spotlight>
  );
}
