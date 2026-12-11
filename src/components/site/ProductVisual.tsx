// Hand-built UI illustrations for each flagship product, so the work grid
// shows the product itself instead of a stock image. Pure CSS/SVG, no assets.

export default function ProductVisual({ slug }: { slug: string }) {
  if (slug === "bilkit") return <BilkitVisual />;
  if (slug === "sqlite-studio") return <SqlVisual />;
  if (slug === "s1pro") return <S1ProVisual />;
  if (slug === "toolnest") return <ToolsVisual />;
  return null;
}

function Window({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b10] shadow-2xl overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06] bg-white/[0.02]">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[10px] text-white/40">{title}</span>
      </div>
      {children}
    </div>
  );
}

function BilkitVisual() {
  // table states as the Bilkit floor view shows them
  const tables = [
    ["T1", "occ"], ["T2", "free"], ["T3", "bill"], ["T4", "occ"],
    ["T5", "res"], ["T6", "occ"], ["T7", "free"], ["T8", "occ"],
  ] as const;
  const tone = {
    occ: "bg-accent-orange/20 border-accent-orange/50 text-accent-orange",
    free: "bg-white/[0.03] border-white/10 text-white/50",
    bill: "bg-green-500/15 border-green-500/40 text-green-400",
    res: "bg-accent-purple/15 border-accent-purple/40 text-accent-purple",
  };
  return (
    <Window title="bilkit / tables">
      <div className="p-4 grid grid-cols-5 gap-3">
        <div className="col-span-3 flex flex-col gap-3">
          <div className="grid grid-cols-4 gap-2">
            {tables.map(([t, st], i) => (
              <div
                key={t}
                className={`aspect-square rounded-lg border grid place-items-center text-[11px] font-semibold transition-transform duration-500 group-hover:scale-105 ${tone[st]}`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {t}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-white/45">
            <span><span className="text-accent-orange">●</span> occupied</span>
            <span><span className="text-green-400">●</span> billed</span>
            <span><span className="text-accent-purple">●</span> reserved</span>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5 flex justify-between items-end">
            <div>
              <p className="text-[9px] text-white/40 uppercase tracking-wider">Today</p>
              <p className="font-display text-base text-white">₹ 38,460</p>
            </div>
            <p className="text-[9px] text-white/50">UPI 62% · Cash 31% · Card 7%</p>
          </div>
        </div>
        <div className="col-span-2 rounded-lg bg-white text-black p-2.5 flex flex-col gap-1.5 rotate-2 group-hover:rotate-0 transition-transform duration-500 shadow-xl font-mono">
          <p className="text-[9px] font-bold">KOT #128 · T4</p>
          <p className="text-[8px] text-black/50">Dine-in · 2 guests</p>
          {[["2×", "Paneer Tikka"], ["1×", "Butter Naan"], ["2×", "Masala Chai"]].map(([q, x]) => (
            <div key={x} className="flex gap-1.5 text-[8.5px] border-b border-dashed border-black/20 pb-1">
              <span className="font-bold">{q}</span>
              <span>{x}</span>
            </div>
          ))}
          <p className="mt-auto text-[8px] text-center bg-black text-white rounded py-0.5">SENT TO KITCHEN</p>
        </div>
      </div>
    </Window>
  );
}

function SqlVisual() {
  return (
    <Window title="sqlite-studio / query.sql">
      <div className="grid grid-cols-5">
        <pre className="col-span-3 p-4 font-mono text-[10.5px] leading-relaxed text-white/80 border-r border-white/[0.06]">
          <span className="text-white/25">1 </span><span className="text-accent-purple">SELECT</span> c.name, <span className="text-[#34d399]">SUM</span>(o.total){"\n"}
          <span className="text-white/25">2 </span><span className="text-accent-purple">FROM</span> customers c{"\n"}
          <span className="text-white/25">3 </span><span className="text-accent-purple">JOIN</span> orders o <span className="text-accent-purple">ON</span> o.cid = c.id{"\n"}
          <span className="text-white/25">4 </span><span className="text-accent-purple">GROUP BY</span> c.name;{"\n"}
          <span className="text-white/25">5 </span><span className="text-[#34d399]">✓ 4 rows · 0.4 ms · in browser</span>
        </pre>
        <svg viewBox="0 0 160 120" className="col-span-2 w-full h-full p-2">
          <defs>
            <marker id="arr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" fill="#34d399" />
            </marker>
          </defs>
          <rect x="8" y="12" width="62" height="44" rx="6" fill="#111118" stroke="rgba(255,255,255,.15)" />
          <text x="16" y="26" fill="#fff" fontSize="8" fontFamily="monospace">customers</text>
          <text x="16" y="38" fill="#888" fontSize="6.5" fontFamily="monospace">id · name</text>
          <text x="16" y="48" fill="#888" fontSize="6.5" fontFamily="monospace">city</text>
          <rect x="88" y="62" width="62" height="44" rx="6" fill="#111118" stroke="rgba(52,211,153,.5)" />
          <text x="96" y="76" fill="#fff" fontSize="8" fontFamily="monospace">orders</text>
          <text x="96" y="88" fill="#888" fontSize="6.5" fontFamily="monospace">id · cid</text>
          <text x="96" y="98" fill="#888" fontSize="6.5" fontFamily="monospace">total</text>
          <path d="M70 34 C 100 34, 80 84, 88 84" stroke="#34d399" strokeWidth="1.2" fill="none" strokeDasharray="3 3" markerEnd="url(#arr)" className="animate-[dash_2s_linear_infinite]" />
        </svg>
      </div>
    </Window>
  );
}

function S1ProVisual() {
  return (
    <div className="relative h-full min-h-[200px] grid place-items-center">
      <div className="absolute w-56 h-56 rounded-full border border-accent-blue/20 animate-[ping_3s_ease-out_infinite]" />
      <div className="absolute w-40 h-40 rounded-full border border-accent-blue/30" />
      <div className="absolute w-40 h-40 rounded-full bg-accent-blue/10 blur-xl" />
      <div className="relative w-[118px] h-[220px] rounded-[26px] border-[5px] border-[#1d1d24] bg-[#0b0b10] shadow-2xl p-2 flex flex-col gap-2 group-hover:-translate-y-2 transition-transform duration-500">
        <div className="mx-auto w-10 h-3 rounded-full bg-black" />
        <div className="rounded-xl bg-accent-blue/15 border border-accent-blue/30 p-2">
          <p className="text-[8px] text-accent-blue font-semibold">ENTERED ZONE</p>
          <p className="text-[10px] text-white mt-0.5">Masjid · 120 m</p>
          <p className="text-[8px] text-white/50 mt-1">🔕 Silent on</p>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-2">
          <p className="text-[8px] text-white/40">Next zone</p>
          <p className="text-[10px] text-white">College · 300 m</p>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-2">
          <p className="text-[8px] text-white/40">VIP callers</p>
          <p className="text-[10px] text-white">Mom, Dad</p>
        </div>
      </div>
    </div>
  );
}

function ToolsVisual() {
  const tools = ["PDF", "EMI", "JSON", "CGPA", "GST", "UUID", "SHA", "km→mi", "Age", "CTC", "Base64", "Aa"];
  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
      {tools.map((t, i) => (
        <div
          key={t}
          className="aspect-square rounded-xl border border-white/[0.07] bg-white/[0.03] grid place-items-center font-mono text-[11px] text-white/70 group-hover:border-accent-purple/40 transition-colors"
          style={{ transitionDelay: `${i * 30}ms` }}
        >
          {t}
        </div>
      ))}
    </div>
  );
}
