import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Award, ShieldCheck } from "lucide-react";
import PlayBadge from "@/components/site/PlayBadge";
import { BILKIT_PLAY_URL } from "@/lib/works";

const cols = [
  {
    h: "Services",
    items: [
      { n: "Web platforms", h: "/services/web-development" },
      { n: "Mobile apps", h: "/services/mobile-development" },
      { n: "AI & automation", h: "/services/ai-development" },
      { n: "ERP, POS & CRM", h: "/services/erp-crm-systems" },
      { n: "Cloud & DevOps", h: "/services/cloud-services" },
      { n: "SaaS products", h: "/services/saas-development" },
      { n: "UI/UX design", h: "/services/ui-ux-design" },
    ],
  },
  {
    h: "Products",
    items: [
      { n: "Bilkit POS", h: "/bilkit" },
      { n: "SQLite Studio", h: "/sql-compiler" },
      { n: "S1Pro", h: "/s1pro" },
      { n: "All work", h: "/portfolio" },
      { n: "Pricing estimate", h: "/pricing" },
    ],
  },
  {
    h: "Company",
    items: [
      { n: "About", h: "/about" },
      { n: "Leadership", h: "/leadership" },
      { n: "Founder: Ammar Master", h: "/founder/ammar-master" },
      { n: "Founder: Jalaluddin Master", h: "/founder/jalaluddin-master" },
      { n: "Blog", h: "/blog" },
      { n: "Careers", h: "/careers" },
    ],
  },
  {
    h: "Programs",
    items: [
      { n: "Internship program", h: "/internship" },
      { n: "Verify a certificate", h: "/verify-certificate" },
      { n: "Client hub", h: "/client" },
    ],
  },
];

const socials = [
  { n: "LinkedIn", h: "https://linkedin.com/company/prodevopz" },
  { n: "Instagram", h: "https://instagram.com/prodevopz.in" },
  { n: "X", h: "https://x.com/Ammarmaster_" },
  { n: "GitHub", h: "https://github.com/Ammarmaster" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 mt-auto border-t border-white/[0.06] bg-[#050507] overflow-hidden">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent-orange/60 to-transparent" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo.jpg" alt="ProDevOpz logo" width={36} height={36} className="w-9 h-9 rounded-lg bg-black ring-1 ring-white/10" />
              <span className="font-display text-xl font-semibold text-white tracking-tight">ProDevOpz</span>
            </Link>
            <p className="text-white/55 leading-relaxed max-w-sm">
              We design, build and ship software products for startups and growing businesses. Web, mobile, AI and the cloud behind them.
            </p>
            <a href="mailto:contactprodevopz@gmail.com" className="inline-flex items-center gap-2 text-white hover:text-accent-orange transition-colors w-fit">
              <Mail className="w-4 h-4" /> contactprodevopz@gmail.com
            </a>
            <div className="flex items-center gap-3">
              <PlayBadge href={BILKIT_PLAY_URL} size="sm" />
              <span className="text-xs text-white/45 leading-tight">Bilkit Restaurant POS<br />on Google Play</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                <Award className="w-3.5 h-3.5 text-accent-orange" /> MSME (Udyam) registered
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-purple" /> ISO 9001:2015 aligned
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.h}>
                <p className="eyebrow mb-4">{c.h}</p>
                <ul className="flex flex-col gap-2.5">
                  {c.items.map((i) => (
                    <li key={i.h}>
                      <Link href={i.h} className="text-sm text-white/60 hover:text-white transition-colors">
                        {i.n}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 select-none pointer-events-none" aria-hidden>
          <p className="font-display font-semibold tracking-[-0.06em] leading-[0.8] text-[22vw] lg:text-[16.5rem] bg-gradient-to-b from-white/[0.10] to-transparent bg-clip-text text-transparent text-center">
            ProDevOpz
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">© {year} ProDevOpz Technologies. Built in India, shipped worldwide.</p>
          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <a key={s.n} href={s.h} target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 hover:text-white inline-flex items-center gap-0.5 transition-colors">
                {s.n} <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
