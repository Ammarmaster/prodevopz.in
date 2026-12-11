import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ReceiptIndianRupee,
  LayoutGrid,
  ShoppingBag,
  ChefHat,
  QrCode,
  Printer,
  Users,
  BarChart3,
  Check,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import PlayBadge from "@/components/site/PlayBadge";
import ProductVisual from "@/components/site/ProductVisual";
import Faq from "@/components/site/Faq";
import { BILKIT_ICON, BILKIT_PLAY_URL } from "@/lib/works";
import { ogImage } from "@/lib/seo";

const SITE = "https://prodevopz.jobsio.in";
const PLAY = "https://play.google.com/store/apps/details?id=com.ezbill.app";
const TITLE = "Bilkit: Restaurant POS & Billing App (formerly EzBill)";
const DESC =
  "Bilkit is a restaurant POS and billing app for restaurants, cafes, hotels, dhabas, bakeries and cloud kitchens in India. Tables, KOT and kitchen display, GST bills, QR menu ordering, thermal printing and sales reports. Free on Google Play.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "Bilkit", "Bilkit POS", "Bilkit app", "EzBill", "EzBill app", "restaurant POS", "restaurant billing app",
    "restaurant billing software India", "KOT app", "kitchen display system", "GST billing app", "QR menu ordering",
    "cafe billing app", "dhaba billing app", "cloud kitchen POS", "thermal printer billing app", "ProDevOpz",
  ],
  alternates: { canonical: "/bilkit" },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${SITE}/bilkit`,
    siteName: "ProDevOpz",
    locale: "en_IN",
    type: "website",
    images: [ogImage("Bilkit: your whole restaurant in one app", "Restaurant POS · Free on Google Play"), { url: BILKIT_ICON, width: 512, height: 512, alt: "Bilkit app icon" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [ogImage("Bilkit: your whole restaurant in one app", "Restaurant POS · Free on Google Play").url] },
  other: { "google-play-app": "app-id=com.ezbill.app" },
};

const features = [
  { I: ReceiptIndianRupee, t: "Billing and GST", d: ["Restaurant bills with CGST and SGST", "Cash, UPI and card, or split one bill", "Search old bills in history"] },
  { I: LayoutGrid, t: "Table management", d: ["See available, occupied, billed and reserved tables", "Take dine-in orders table by table"] },
  { I: ShoppingBag, t: "Takeaway orders", d: ["Walk-in and pickup orders in a few taps", "Track unpaid takeaway orders"] },
  { I: ChefHat, t: "KOT and kitchen display", d: ["Kitchen order tickets the moment an order is placed", "Pending, cooking and ready on the kitchen screen"] },
  { I: QrCode, t: "QR menu ordering", d: ["Guests scan a table QR, browse and order", "Staff confirm or reject QR orders"] },
  { I: Printer, t: "Thermal printing", d: ["Bills and KOTs on 58 mm and 80 mm printers", "Connect supported printers by Bluetooth"] },
  { I: Users, t: "Menu and staff", d: ["Dishes, prices, photos and categories", "Import a paper menu from a photo with AI", "Separate logins for waiters and kitchen"] },
  { I: BarChart3, t: "Sales and cash closing", d: ["Daily, monthly and yearly sales", "Compare cash, UPI and card", "Close the counter at day end"] },
];

const venues = ["Restaurants", "Cafes", "Hotels", "Dhabas", "Bakeries", "Takeaway shops", "Cloud kitchens"];

const faqs = [
  { q: "What is Bilkit?", a: "Bilkit is a restaurant POS and billing app made by ProDevOpz. It handles tables, orders, kitchen tickets, GST bills, QR menu ordering, thermal printing and sales reports from one Android app." },
  { q: "Is Bilkit the same as EzBill?", a: "Yes. EzBill was renamed to Bilkit with a new name and icon. Existing users update the app from Google Play and log in with the same account." },
  { q: "Does Bilkit make GST bills?", a: "Yes. Bilkit makes restaurant bills with CGST and SGST and accepts cash, UPI and card payments, including one bill split across methods." },
  { q: "Which printers does Bilkit support?", a: "Bilkit prints bills and KOTs on supported 58 mm and 80 mm thermal printers connected by Bluetooth." },
  { q: "Where can I download Bilkit?", a: "Bilkit is on the Google Play Store for Android phones and tablets: search “Bilkit: Restaurant POS Billing” or use the Google Play button on this page." },
  { q: "Can ProDevOpz customise Bilkit for my restaurant chain?", a: "Yes. ProDevOpz builds custom features, integrations and multi-outlet setups on top of Bilkit for chains and franchises. Contact us for a scoped quote." },
];

export default function BilkitPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}/bilkit#software`,
        name: "Bilkit",
        alternateName: ["Bilkit: Restaurant POS Billing", "Bilkit POS", "EzBill", "EZBill"],
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Restaurant POS",
        operatingSystem: "Android",
        description: DESC,
        url: `${SITE}/bilkit`,
        image: BILKIT_ICON,
        downloadUrl: PLAY,
        installUrl: PLAY,
        sameAs: [PLAY],
        featureList: features.flatMap((f) => f.d),
        audience: { "@type": "BusinessAudience", audienceType: venues.join(", ") },
        countriesSupported: "IN",
        author: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE}/bilkit#android`,
        name: "Bilkit: Restaurant POS Billing",
        operatingSystem: "Android",
        applicationCategory: "BusinessApplication",
        installUrl: PLAY,
        url: PLAY,
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE}/bilkit`,
        url: `${SITE}/bilkit`,
        name: TITLE,
        description: DESC,
        about: { "@id": `${SITE}/bilkit#software` },
        isPartOf: { "@id": `${SITE}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/bilkit#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 flex flex-col gap-28 text-left">
      {/* BreadcrumbList schema comes from <Breadcrumbs /> */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ label: "Work", href: "/portfolio" }, { label: "Bilkit" }]} />

      {/* Hero */}
      <section className="grid lg:grid-cols-12 gap-12 items-center -mt-12">
        <div className="lg:col-span-6 flex flex-col gap-7">
          <Reveal>
            <div className="flex items-center gap-4">
              <Image src={BILKIT_ICON} alt="Bilkit restaurant POS app icon" width={72} height={72} priority className="rounded-2xl ring-1 ring-white/10 shadow-[0_20px_50px_-15px_rgba(255,107,0,0.6)]" />
              <div>
                <p className="eyebrow">Restaurant POS · Android</p>
                <p className="text-sm text-white/55 mt-1">By ProDevOpz · formerly EzBill</p>
              </div>
            </div>
          </Reveal>
          <h1 className="font-display font-semibold text-6xl sm:text-7xl tracking-[-0.05em] leading-[0.92] text-white">
            <SplitWords text="Bilkit." />
            <br />
            <span className="font-serif italic font-normal text-gradient text-5xl sm:text-6xl">Your whole restaurant in one app.</span>
          </h1>
          <Reveal delay={0.2}>
            <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-xl">
              Take orders, send them to the kitchen, print GST bills and track daily sales. Built for restaurants, cafes, hotels, dhabas, bakeries, takeaway shops and cloud kitchens across India.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-wrap items-center gap-3">
              <PlayBadge href={BILKIT_PLAY_URL} size="lg" />
              <Link href="/#contact" className="btn-ghost">Custom setup for chains <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-wrap gap-2">
              {venues.map((v) => (
                <span key={v} className="text-xs text-white/65 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">{v}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:col-span-6">
          <div className="group relative rounded-3xl border border-white/[0.08] bg-black/30 p-5 sm:p-7">
            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_70%_10%,rgba(255,107,0,0.25),transparent_60%)] pointer-events-none" />
            <div className="relative"><ProductVisual slug="bilkit" /></div>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section className="flex flex-col gap-12">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">What you can do</p>
          <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] leading-[0.95] text-white">
            From table to bill, <span className="font-serif italic font-normal text-white/50">without the chaos.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(({ I, t, d }, i) => (
            <Reveal key={t} delay={(i % 4) * 0.06}>
              <div className="glass-card p-6 h-full flex flex-col gap-4">
                <span className="w-11 h-11 rounded-xl grid place-items-center bg-accent-orange/15 text-accent-orange"><I className="w-5 h-5" /></span>
                <h3 className="font-display text-xl font-semibold text-white">{t}</h3>
                <ul className="flex flex-col gap-2">
                  {d.map((x) => (
                    <li key={x} className="flex gap-2 text-sm text-white/60 leading-snug"><Check className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Renamed note */}
      <section className="glass-panel p-8 sm:p-10 grid md:grid-cols-[auto,1fr,auto] gap-6 items-center">
        <Image src={BILKIT_ICON} alt="" width={56} height={56} className="rounded-xl" />
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Already using EzBill?</h2>
          <p className="text-white/60 mt-1">Bilkit is the same app with a new name and icon. Update from Google Play and log in with your existing account.</p>
        </div>
        <PlayBadge href={BILKIT_PLAY_URL} />
      </section>

      {/* FAQ */}
      <section className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">Questions</p>
          <h2 className="font-display font-semibold text-5xl tracking-[-0.045em] leading-[0.95] text-white">Bilkit <span className="font-serif italic font-normal text-white/50">FAQ.</span></h2>
        </div>
        <div className="lg:col-span-8"><Faq items={faqs} /></div>
      </section>

      {/* CTA */}
      <section className="relative glass-panel p-10 sm:p-16 text-center overflow-hidden mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/20 via-transparent to-accent-purple/15 pointer-events-none" />
        <div className="relative flex flex-col items-center gap-6">
          <h2 className="font-display font-semibold text-5xl sm:text-6xl tracking-[-0.045em] text-white">
            Run service, <span className="font-serif italic font-normal text-gradient">not paperwork.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-lg">Download Bilkit on Android, or talk to us about a custom setup for your outlets.</p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <PlayBadge href={BILKIT_PLAY_URL} size="lg" />
            <Link href="/#contact" className="btn-primary">Talk to the team <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
