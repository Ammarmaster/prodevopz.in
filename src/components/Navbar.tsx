"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown, Bot, Cloud, Globe, Boxes, Smartphone } from "lucide-react";

const links = [
  { name: "Work", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
];

const servicesMenu = [
  { name: "Web platforms", slug: "web-development", d: "Next.js SaaS, portals, SEO", I: Globe },
  { name: "Mobile apps", slug: "mobile-development", d: "Flutter, Kotlin, React Native", I: Smartphone },
  { name: "AI & automation", slug: "ai-development", d: "LLMs, RAG, agents", I: Bot },
  { name: "ERP, POS & CRM", slug: "erp-crm-systems", d: "Billing, inventory, HRMS", I: Boxes },
  { name: "Cloud & DevOps", slug: "cloud-services", d: "Docker, K8s, CI/CD", I: Cloud },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [svc, setSvc] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        className={`w-full flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] rounded-full border ${
          scrolled
            ? "max-w-5xl bg-[#0b0b0f]/75 backdrop-blur-xl border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] px-3 py-2"
            : "max-w-7xl bg-transparent border-transparent px-4 py-3"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 group pl-1" aria-label="ProDevOpz home">
          <Image src="/logo.jpg" alt="" width={32} height={32} priority className="w-8 h-8 rounded-lg object-contain bg-black ring-1 ring-white/10 group-hover:scale-105 transition-transform" />
          <span className="font-display font-semibold text-[17px] tracking-tight text-white">
            ProDevOpz
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          <div className="relative" onMouseEnter={() => setSvc(true)} onMouseLeave={() => setSvc(false)}>
            <button
              className="flex items-center gap-1 px-3.5 py-2 rounded-full text-sm text-white/70 hover:text-white transition-colors"
              aria-expanded={svc}
              onClick={() => setSvc((v) => !v)}
            >
              Services <ChevronDown className={`w-3.5 h-3.5 transition-transform ${svc ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {svc && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3"
                >
                  <div className="w-[520px] grid grid-cols-2 gap-1 p-2 rounded-2xl bg-[#0d0d12]/95 backdrop-blur-xl border border-white/10 shadow-2xl">
                    {servicesMenu.map(({ name, slug, d, I }) => (
                      <Link
                        key={slug}
                        href={`/services/${slug}`}
                        onClick={() => setSvc(false)}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.05] transition-colors group"
                      >
                        <span className="w-9 h-9 shrink-0 rounded-lg grid place-items-center bg-white/[0.04] border border-white/[0.08] group-hover:border-accent-orange/50 group-hover:text-accent-orange text-white/70 transition-colors">
                          <I className="w-4 h-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-white">{name}</span>
                          <span className="block text-xs text-white/45 mt-0.5">{d}</span>
                        </span>
                      </Link>
                    ))}
                    <Link
                      href="/portfolio"
                      onClick={() => setSvc(false)}
                      className="flex flex-col justify-center p-3 rounded-xl bg-gradient-to-br from-accent-orange/20 to-transparent border border-accent-orange/20 hover:border-accent-orange/50 transition-colors"
                    >
                      <span className="text-sm font-medium text-white flex items-center gap-1">See shipped work <ArrowUpRight className="w-3.5 h-3.5" /></span>
                      <span className="text-xs text-white/50 mt-0.5">12 products, live and open source</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.map((l) => {
            const active = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-3.5 py-2 rounded-full text-sm transition-colors ${active ? "text-white" : "text-white/70 hover:text-white"}`}
              >
                {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white/[0.07]" />}
                <span className="relative">{l.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <Link href="/internship" className="px-3.5 py-2 rounded-full text-sm text-white/70 hover:text-white transition-colors">
            Internships
          </Link>
          <Link href="/#contact" className="btn-primary !py-2.5 !px-4 !text-[13px]">
            Start a project <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 top-0 -z-10 bg-[#060608]/97 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col overflow-y-auto"
          >
            <div className="flex flex-col">
              {[{ name: "Home", href: "/" }, ...links, { name: "Internships", href: "/internship" }, { name: "Client Hub", href: "/client" }].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4 }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 border-b border-white/[0.07] font-display text-3xl text-white">
                    {l.name}
                    <ArrowUpRight className="w-5 h-5 text-white/30" />
                  </Link>
                </motion.div>
              ))}
            </div>
            <p className="eyebrow mt-8 mb-3">Services</p>
            <div className="grid grid-cols-2 gap-2">
              {servicesMenu.map(({ name, slug, I }) => (
                <Link key={slug} href={`/services/${slug}`} onClick={() => setOpen(false)} className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white/80">
                  <I className="w-4 h-4 text-accent-orange" /> {name}
                </Link>
              ))}
            </div>
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary justify-center mt-8">
              Start a project <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
