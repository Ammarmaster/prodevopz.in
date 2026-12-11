// "Get it on Google Play" badge linking to a Play Store listing.
// Drawn in SVG/CSS so it stays crisp and needs no image file.

export function PlayIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 26" className={className} aria-hidden>
      <path d="M1.1.6C.8.9.6 1.4.6 2v22c0 .6.2 1.1.5 1.4l.1.1L13.5 13.2v-.3L1.2.5l-.1.1z" fill="#00d7fe" />
      <path d="M17.6 17.3l-4.1-4.1v-.3l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8-.1-.1z" fill="#ffce00" />
      <path d="M17.7 17.2L13.5 13 1.1 25.4c.5.5 1.2.5 2.1.1l14.5-8.3" fill="#ff3a44" />
      <path d="M17.7 8.8L3.2.5C2.3 0 1.6.1 1.1.6L13.5 13l4.2-4.2z" fill="#00f076" />
    </svg>
  );
}

export default function PlayBadge({
  href,
  size = "md",
  className = "",
}: {
  href: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const pad = size === "lg" ? "pl-4 pr-6 py-3 gap-3" : size === "sm" ? "pl-2.5 pr-3.5 py-1.5 gap-2" : "pl-3 pr-5 py-2.5 gap-2.5";
  const icon = size === "lg" ? "w-7 h-7" : size === "sm" ? "w-4 h-4" : "w-5 h-5";
  const big = size === "lg" ? "text-xl" : size === "sm" ? "text-[13px]" : "text-base";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get it on Google Play"
      className={`inline-flex items-center ${pad} rounded-xl bg-black border border-white/25 hover:border-white/60 hover:-translate-y-0.5 transition-all text-white shadow-lg ${className}`}
    >
      <PlayIcon className={icon} />
      <span className="flex flex-col leading-none text-left">
        <span className="text-[9px] uppercase tracking-wider text-white/80">Get it on</span>
        <span className={`${big} font-semibold tracking-tight mt-0.5`}>Google Play</span>
      </span>
    </a>
  );
}
