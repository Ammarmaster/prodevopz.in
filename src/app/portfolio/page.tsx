import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { FlagshipCard, OpenSourceCard, LabCard } from "@/components/site/WorkCards";
import { flagship, openSource, engineered } from "@/lib/works";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Products & Software Portfolio",
  description:
    "Explore flagship software products and custom systems engineered by ProDevOpz, including Bilkit, SQLite Studio, S1Pro, NestTools, open-source CLIs devdust and yearincode, and more.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    images: [ogImage("Products & Software Portfolio")],
    title: "Products & Software Portfolio",
    description:
      "Explore flagship software products and custom systems engineered by ProDevOpz, including Bilkit, SQLite Studio, S1Pro, NestTools, open-source CLIs devdust and yearincode, and more.",
    url: "https://prodevopz.jobsio.in/portfolio",
    siteName: "ProDevOpz",
    locale: "en_IN",
    type: "website",
  },
};

export default function Portfolio() {
  const total = flagship.length + openSource.length + engineered.length;
  const all = [...flagship, ...openSource, ...engineered];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://prodevopz.jobsio.in/portfolio",
    url: "https://prodevopz.jobsio.in/portfolio",
    name: "ProDevOpz products and portfolio",
    description: "Software products designed, built and run by ProDevOpz.",
    isPartOf: { "@id": "https://prodevopz.jobsio.in/#website" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: all.length,
      itemListElement: all.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareApplication",
          name: w.name,
          description: w.desc,
          applicationCategory: w.category,
          ...(w.href ? { url: `https://prodevopz.jobsio.in${w.href}` } : w.external ? { url: w.external } : {}),
          ...(w.playStore ? { installUrl: w.playStore, operatingSystem: "Android" } : {}),
          creator: { "@id": "https://prodevopz.jobsio.in/#organization" },
        },
      })),
    },
  };
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 flex flex-col gap-24 text-left">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ label: "Work" }]} />

      <header className="flex flex-col gap-6 max-w-4xl">
        <Reveal><p className="eyebrow">Work · {total} products</p></Reveal>
        <h1 className="font-display font-semibold text-6xl sm:text-8xl tracking-[-0.05em] leading-[0.9] text-white">
          <SplitWords text="Things we" />{" "}
          <span className="font-serif italic font-normal text-gradient">built and run.</span>
        </h1>
        <Reveal delay={0.2}>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            Every product here was designed, engineered and launched by the ProDevOpz team. Some are live with real users, some are open source, some are in the lab. All of them are the proof behind what we build for clients.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-wrap gap-2">
            {[["Live products", "#live"], ["Open source", "#oss"], ["From the lab", "#lab"]].map(([l, h]) => (
              <a key={h} href={h} className="btn-ghost !py-2 !px-4 !text-sm">{l}</a>
            ))}
          </div>
        </Reveal>
      </header>

      <section id="live" className="scroll-mt-28 flex flex-col gap-8">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">Live products</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {flagship.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 0.1}><FlagshipCard w={w} /></Reveal>
          ))}
        </div>
      </section>

      <section id="oss" className="scroll-mt-28 flex flex-col gap-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">Open source</h2>
          <p className="text-white/55 mt-2">Zero-dependency developer tools published on npm, with CI on every commit.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {openSource.map((w, i) => (
            <Reveal key={w.slug} delay={i * 0.1}><OpenSourceCard w={w} /></Reveal>
          ))}
        </div>
      </section>

      <section id="lab" className="scroll-mt-28 flex flex-col gap-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">From the lab</h2>
          <p className="text-white/55 mt-2">Client builds and in-house products in production or active development.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {engineered.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 3) * 0.07}>
              <LabCard w={w} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative glass-panel p-10 sm:p-16 text-center overflow-hidden mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/20 via-transparent to-accent-purple/15 pointer-events-none" />
        <div className="relative flex flex-col items-center gap-6">
          <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] text-white">
            Yours could be <span className="font-serif italic font-normal text-gradient">next.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-lg">Same team, same process, same quality. Tell us what you are building.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/#contact" className="btn-primary justify-center">Start a project <ArrowUpRight className="w-4 h-4" /></Link>
            <Link href="/pricing" className="btn-ghost justify-center">Estimate the cost</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
