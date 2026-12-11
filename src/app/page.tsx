import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  Award,
  ShieldCheck,
  Check,
  X as XIcon,
  Mail,
  Sparkles,
} from "lucide-react";
import ProjectEstimator from "@/components/ProjectEstimator";
import HeroCanvas from "@/components/site/HeroCanvas";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import Counter from "@/components/site/Counter";
import ServiceTabs from "@/components/site/ServiceTabs";
import ProcessLine from "@/components/site/ProcessLine";
import Faq from "@/components/site/Faq";
import RotatingWord from "@/components/site/RotatingWord";
import ContactCard from "@/components/site/ContactCard";
import { FlagshipCard, OpenSourceCard, LabCard } from "@/components/site/WorkCards";
import { flagship, openSource, engineered, stack, BILKIT_ICON, BILKIT_PLAY_URL } from "@/lib/works";
import { PlayIcon } from "@/components/site/PlayBadge";
import { jsonLd } from "@/lib/jsonld";

const team = [
  { name: "Ammar Master", role: "Founder & Lead Engineer", img: "/ammar-master-jalaluddin-master-founder-prodevopz.jpg", href: "/founder/ammar-master", note: "Also known as Md Jalaluddin Master" },
  { name: "Saad Mulla", role: "Chief Executive Officer", img: "/team/saad-mulla-ceo-of-prodevopz.jpg", href: "/leadership/saad-mulla", note: "Dodda Ballapur, Karnataka" },
  { name: "Ruvaid Shaikh", role: "Co-Founder", img: "/team/ruvaid-shaikh-cofounder-of-prodevopz.jpg", href: "/leadership/ruvaid-shaikh", note: "Sangli, Maharashtra" },
  { name: "Vaibhav Yalamalle", role: "Managing Director", img: "/team/vaibhav-yalamalle-md-of-prodevopz.jpg", href: "/leadership/vaibhav-yalamalle", note: "Athani, Karnataka" },
];

const stats = [
  { v: "12+", l: "Products built in-house", s: "Live, in production or open source" },
  { v: "1,000+", l: "Tools live on NestTools", s: "Every one runs in the browser" },
  { v: "25+", l: "Client businesses", s: "Retail, education, services, SaaS" },
  { v: "5,000+", l: "Engineers trained", s: "Through our internship cohorts" },
];

const compare = [
  ["Ships and runs its own products", true, false, false],
  ["Fixed-scope quote before work starts", true, false, true],
  ["Weekly live demo on a staging link", true, false, false],
  ["Design, mobile, web, AI and cloud in one team", true, true, false],
  ["You own 100% of the code and accounts", true, false, true],
  ["Founder-level attention on your project", true, false, true],
] as const;

const faqs = [
  { q: "How much does a project cost?", a: "Most MVPs land between ₹1–5 lakh and most full products between ₹5–15 lakh, depending on platforms and features. Use the estimator above for a ballpark; after a free call you get a fixed written quote, so the number does not drift." },
  { q: "How long until I have something live?", a: "A focused MVP usually ships in 4–8 weeks. You get a staging link in the first sprint and a live demo every week after, so you see progress long before launch day." },
  { q: "Do I own the code?", a: "Yes. The repository, cloud accounts, domains and store listings are created in your name or transferred to you at handover. No lock-in." },
  { q: "Can you sign an NDA?", a: "Yes, before the first detailed call if you prefer. Your idea stays yours." },
  { q: "Which technologies do you use?", a: "Mostly Next.js, React and Node on the web; Flutter and Kotlin on mobile; PostgreSQL, Supabase and Prisma for data; Docker and Kubernetes on AWS, GCP or Cloudflare; OpenAI and Claude for AI features. We pick what fits your product, not what is fashionable." },
  { q: "What happens after launch?", a: "We stay on: monitoring, fixes, and new features on a monthly plan, or a clean handover to your own team with documentation." },
];

export default function Home() {
  return (
    <div className="w-full overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": "https://prodevopz.jobsio.in/#faq",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      {/* ───────── HERO ───────── */}
      <section className="relative -mt-24 min-h-[100svh] flex items-center pt-28 pb-16">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute top-1/3 right-[8%] w-[520px] h-[520px] rounded-full bg-accent-orange/20 blur-[140px] pointer-events-none" />

        <div className="absolute inset-0 lg:left-[42%] opacity-60 lg:opacity-100">
          <HeroCanvas />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 w-full grid lg:grid-cols-12 gap-10 pointer-events-none">
          <div className="lg:col-span-7 flex flex-col gap-7 pointer-events-auto">
            <Reveal>
              <Link href="#work" className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur text-sm text-white/80 hover:border-white/25 transition-colors w-fit">
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                  <span className="pulse-dot" /> 4 products live
                </span>
                See what we have shipped <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>

            <h1 className="font-display font-semibold tracking-[-0.045em] leading-[0.95] text-[13vw] sm:text-7xl lg:text-[5.6rem] text-white">
              <SplitWords text="We build software" />
              <br />
              <span className="inline-flex items-baseline gap-[0.25em]">
                <SplitWords text="that" delay={0.25} />
                <RotatingWord
                  words={["ships.", "scales.", "sells."]}
                  className="font-serif italic font-normal tracking-[-0.02em] text-gradient pr-2"
                />
              </span>
            </h1>

            <Reveal delay={0.35}>
              <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-xl">
                ProDevOpz is a product engineering studio from India. We design and build web platforms, mobile apps and AI systems for startups and growing businesses, and we run products of our own.
              </p>
            </Reveal>

            <Reveal delay={0.45}>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="#contact" className="btn-primary justify-center">
                  Book a free strategy call <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="#work" className="btn-ghost justify-center">
                  See our work
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.55}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {team.map((t) => (
                      <span key={t.name} className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#060608]">
                        <Image src={t.img} alt={t.name} fill sizes="36px" className="object-cover object-top" />
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-white/55 leading-tight">
                    Founder-led team.<br />
                    <span className="text-white/80">You talk to the people building it.</span>
                  </p>
                </div>
                <span className="hidden sm:block w-px h-8 bg-white/10" />
                <div className="flex gap-4 text-xs text-white/55">
                  <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-accent-orange" /> MSME registered</span>
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-accent-purple" /> ISO 9001 aligned</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Floating proof chips around the 3D core (desktop) */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <a href={BILKIT_PLAY_URL} target="_blank" rel="noopener noreferrer" className="absolute top-[8%] right-[4%] float-y glass-panel !bg-[#0b0b10]/85 !rounded-2xl px-4 py-3 flex items-center gap-3 pointer-events-auto hover:border-white/25 transition-colors">
              <Image src={BILKIT_ICON} alt="Bilkit app icon" width={36} height={36} className="rounded-lg" />
              <div>
                <p className="text-sm text-white font-medium">Bilkit POS</p>
                <p className="text-[11px] text-white/60 flex items-center gap-1.5"><PlayIcon className="w-3 h-3" /> on Google Play</p>
              </div>
            </a>
            <div className="absolute bottom-[18%] left-[0%] float-y [animation-delay:-2s] glass-panel !bg-[#0b0b10]/85 !rounded-2xl px-4 py-3 pointer-events-auto">
              <p className="font-mono text-[11px] text-white/45">sqlite-studio</p>
              <p className="font-mono text-sm text-[#34d399]">✓ query · 0.4 ms</p>
            </div>
            <div className="absolute bottom-[4%] right-[10%] float-y [animation-delay:-4s] glass-panel !bg-[#0b0b10]/85 !rounded-2xl px-4 py-3 pointer-events-auto">
              <p className="font-mono text-[11px] text-white/45">$ npm i -g devdust</p>
              <p className="font-mono text-sm text-white">open source on npm</p>
            </div>
          </div>
        </div>

        <a href="#stack" className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors">
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* ───────── STACK MARQUEE ───────── */}
      <section id="stack" className="relative py-10 border-y border-white/[0.06] bg-white/[0.01]">
        <p className="eyebrow text-center mb-6">The stack behind every product we ship</p>
        <div className="marquee-mask marquee-pause overflow-hidden">
          <div className="animate-marquee gap-3">
            {[...stack, ...stack].map((t, i) => (
              <span key={i} className="shrink-0 px-5 py-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] font-display text-lg text-white/55 hover:text-white hover:border-accent-orange/50 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── STATS ───────── */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-3xl overflow-hidden border border-white/[0.06]">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="bg-[#08080b] p-6 sm:p-10 flex flex-col gap-2 h-full">
              <Counter value={s.v} className="font-display font-semibold text-4xl sm:text-6xl tracking-[-0.04em] text-white" />
              <p className="text-white/85 font-medium">{s.l}</p>
              <p className="text-sm text-white/45">{s.s}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── WORK ───────── */}
      <section id="work" className="max-w-7xl mx-auto px-5 md:px-8 pb-24 sm:pb-32 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <Reveal><p className="eyebrow mb-4">Selected work · 01</p></Reveal>
            <h2 className="font-display font-semibold text-5xl sm:text-7xl tracking-[-0.045em] leading-[0.95] text-white">
              <SplitWords text="Proof," />{" "}
              <span className="font-serif italic font-normal text-white/50">not promises.</span>
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="text-white/55 max-w-md text-lg">
              Products we designed, built and still run. The same team, process and code quality goes into every client project.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {flagship.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 0.1}>
              <FlagshipCard w={w} />
            </Reveal>
          ))}
        </div>

        {/* Open source */}
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {openSource.map((w, i) => (
            <Reveal key={w.slug} delay={i * 0.1}>
              <OpenSourceCard w={w} />
            </Reveal>
          ))}
        </div>

        {/* More we've engineered */}
        <div className="mt-20">
          <div className="flex items-end justify-between mb-8">
            <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">More from the lab</h3>
            <Link href="/portfolio" className="text-sm text-white/60 hover:text-white inline-flex items-center gap-1">All work <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {engineered.map((w, i) => (
              <Reveal key={w.slug} delay={(i % 3) * 0.07}>
                <LabCard w={w} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section className="relative py-24 sm:py-32 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="mb-14 max-w-3xl">
            <Reveal><p className="eyebrow mb-4">What we do · 02</p></Reveal>
            <h2 className="font-display font-semibold text-5xl sm:text-7xl tracking-[-0.045em] leading-[0.95] text-white">
              <SplitWords text="One team for" />{" "}
              <span className="font-serif italic font-normal text-gradient">the whole product.</span>
            </h2>
          </div>
          <ServiceTabs />
        </div>
      </section>

      {/* ───────── PROCESS ───────── */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32 flex flex-col gap-6">
            <Reveal><p className="eyebrow">How we work · 03</p></Reveal>
            <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] leading-[0.95] text-white">
              From first call to <span className="font-serif italic font-normal text-gradient">launch</span> in weeks.
            </h2>
            <p className="text-white/55 text-lg max-w-md">
              No black box. You see the product every week and you always know what is next, what it costs and when it lands.
            </p>
            <Link href="#contact" className="btn-ghost w-fit">Start with a free call <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
        </div>
        <div className="lg:col-span-7"><ProcessLine /></div>
      </section>

      {/* ───────── WHY US ───────── */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32 border-t border-white/[0.06]">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Reveal><p className="eyebrow mb-4">Why ProDevOpz · 04</p></Reveal>
          <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] leading-[0.95] text-white">
            A product team, <span className="font-serif italic font-normal text-white/50">not a vendor.</span>
          </h2>
        </div>
        <Reveal>
          <div className="glass-panel overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-white/[0.07]">
                  <th className="p-5 sm:p-6 font-normal text-white/45 text-sm w-1/2"></th>
                  <th className="p-5 sm:p-6 text-center">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-orange/15 border border-accent-orange/30 text-white text-sm font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-accent-orange" /> ProDevOpz
                    </span>
                  </th>
                  <th className="p-5 sm:p-6 text-center text-sm font-medium text-white/50">Typical agency</th>
                  <th className="p-5 sm:p-6 text-center text-sm font-medium text-white/50">Freelancer</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([label, ...vals]) => (
                  <tr key={label} className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="p-5 sm:p-6 text-white/80">{label}</td>
                    {vals.map((v, i) => (
                      <td key={i} className={`p-5 sm:p-6 text-center ${i === 0 ? "bg-accent-orange/[0.04]" : ""}`}>
                        {v ? (
                          <Check className={`w-5 h-5 mx-auto ${i === 0 ? "text-accent-orange" : "text-white/50"}`} />
                        ) : (
                          <XIcon className="w-5 h-5 mx-auto text-white/20" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* ───────── TEAM ───────── */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32 border-t border-white/[0.06]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <Reveal><p className="eyebrow mb-4">The people · 05</p></Reveal>
            <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] leading-[0.95] text-white">
              Meet the <span className="font-serif italic font-normal text-gradient">builders.</span>
            </h2>
          </div>
          <Link href="/leadership" className="btn-ghost w-fit">Full leadership <ArrowUpRight className="w-4 h-4" /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {team.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <Link href={t.href} className="group block">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.08] bg-white/[0.02]">
                  <Image
                    src={t.img}
                    alt={`${t.name}, ${t.role} of ProDevOpz`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top grayscale-[60%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-accent-orange">{t.role}</p>
                    <p className="font-display text-lg sm:text-xl font-semibold text-white mt-1">{t.name}</p>
                    <p className="text-xs text-white/50 mt-0.5 hidden sm:block">{t.note}</p>
                  </div>
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center bg-white text-black opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── ESTIMATOR ───────── */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32 border-t border-white/[0.06]">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Reveal><p className="eyebrow mb-4">Budget · 06</p></Reveal>
          <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] leading-[0.95] text-white">
            Price it in <span className="font-serif italic font-normal text-gradient">60 seconds.</span>
          </h2>
          <p className="text-white/55 text-lg mt-5">Pick your platform and features for an instant ballpark. The final quote is fixed and written.</p>
        </div>
        <Reveal><ProjectEstimator /></Reveal>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32 grid lg:grid-cols-12 gap-12 border-t border-white/[0.06]">
        <div className="lg:col-span-4">
          <Reveal><p className="eyebrow mb-4">Questions · 07</p></Reveal>
          <h2 className="font-display font-semibold text-5xl tracking-[-0.045em] leading-[0.95] text-white">
            Straight <span className="font-serif italic font-normal text-white/50">answers.</span>
          </h2>
          <p className="text-white/55 mt-5">Something else on your mind? <a href="mailto:contactprodevopz@gmail.com" className="text-white underline decoration-accent-orange underline-offset-4">Email us</a>.</p>
        </div>
        <div className="lg:col-span-8"><Faq items={faqs} /></div>
      </section>

      {/* ───────── CONTACT / CTA ───────── */}
      <section id="contact" className="relative max-w-7xl mx-auto px-5 md:px-8 py-24 sm:py-32 scroll-mt-24">
        <div className="absolute inset-x-10 top-20 bottom-20 rounded-[48px] bg-gradient-to-br from-accent-orange/25 via-accent-purple/15 to-transparent blur-3xl pointer-events-none" />
        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-7">
            <Reveal><p className="eyebrow">Start a project · 08</p></Reveal>
            <h2 className="font-display font-semibold text-6xl sm:text-8xl tracking-[-0.05em] leading-[0.9] text-white">
              <SplitWords text="Have an idea?" />
              <br />
              <span className="font-serif italic font-normal text-gradient">Let&apos;s ship it.</span>
            </h2>
            <p className="text-white/60 text-lg max-w-md">
              Tell us what you are building. You get a reply within one business day and a free 30-minute call with a founder.
            </p>
            <div className="flex flex-col gap-3">
              {["Free scoping call, no obligation", "Fixed written quote in 72 hours", "NDA on request"].map((x) => (
                <span key={x} className="flex items-center gap-3 text-white/80">
                  <span className="w-6 h-6 rounded-full grid place-items-center bg-accent-orange/15 text-accent-orange"><Check className="w-3.5 h-3.5" /></span>
                  {x}
                </span>
              ))}
            </div>
            <a href="mailto:contactprodevopz@gmail.com" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors w-fit">
              <Mail className="w-4 h-4" /> contactprodevopz@gmail.com
            </a>
          </div>
          <Reveal delay={0.15}><ContactCard /></Reveal>
        </div>
      </section>
    </div>
  );
}
