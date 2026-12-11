"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const types = ["Web platform", "Mobile app", "AI / automation", "ERP / POS", "Cloud / DevOps", "Not sure yet"];
const budgets = ["< ₹1 L", "₹1–5 L", "₹5–15 L", "₹15 L+"];

// Lightweight brief builder. Opens the visitor's mail app with a pre-filled
// project brief, so it needs no backend and no stored personal data.
export default function ContactCard() {
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const href = () => {
    const subject = `Project brief${name ? ` from ${name}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Looking for: ${picked.join(", ") || "-"}`,
      `Budget: ${budget || "-"}`,
      "",
      msg,
    ].join("\n");
    return `mailto:contactprodevopz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const chip = (on: boolean) =>
    `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm border transition-all ${
      on ? "bg-accent-orange text-black border-accent-orange" : "border-white/12 text-white/70 hover:border-white/30 hover:text-white bg-white/[0.02]"
    }`;

  return (
    <form
      className="glass-panel p-6 sm:p-8 flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = href();
      }}
    >
      <div>
        <p className="eyebrow mb-3">What do you need?</p>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button type="button" key={t} onClick={() => toggle(t)} className={chip(picked.includes(t))}>
              {picked.includes(t) && <Check className="w-3.5 h-3.5" />} {t}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow mb-3">Budget</p>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button type="button" key={b} onClick={() => setBudget(b === budget ? "" : b)} className={chip(b === budget)}>
              {b}
            </button>
          ))}
        </div>
      </div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name and company"
        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/35 outline-none focus:border-accent-orange/60 transition-colors"
      />
      <textarea
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        rows={4}
        placeholder="Tell us about the idea, the users, and the deadline."
        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/35 outline-none focus:border-accent-orange/60 transition-colors resize-none"
      />
      <button type="submit" className="btn-primary justify-center">
        Send the brief <ArrowUpRight className="w-4 h-4" />
      </button>
      <p className="text-xs text-white/40 text-center -mt-2">Opens your email app. We reply within one business day.</p>
    </form>
  );
}
