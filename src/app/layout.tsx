import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import { ogImage } from "@/lib/seo";
import SmoothScroll from "@/components/site/SmoothScroll";
import { Inter, Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const tight = Inter_Tight({ subsets: ["latin"], variable: "--font-tight", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "ProDevOpz | Software Development & Technology Company",
    template: "%s | ProDevOpz",
  },
  description:
    "ProDevOpz is a custom software development and technology company building scalable web applications, mobile apps, AI solutions, and software products including Bilkit.",
  keywords: [
    "ProDevOpz",
    "ProDevOpz company",
    "ProDevOpz software",
    "ProDevOpz jobs",
    "Bilkit",
    "Bilkit POS",
    "Bilkit restaurant billing",
    "EzBill",
    "restaurant POS software",
    "restaurant billing app India",
    "software development company",
    "custom software development",
    "technology company",
    "AI development",
    "mobile app development",
    "web development company",
    "enterprise software",
    "billing software",
    "MSME certified software firm",
  ],
  manifest: "/manifest.json",
  applicationName: "ProDevOpz",
  authors: [{ name: "ProDevOpz Technologies", url: "https://prodevopz.jobsio.in" }],
  creator: "ProDevOpz",
  publisher: "ProDevOpz Technologies",
  category: "technology",
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    // Google Search Console: one token per verified property
    google: ["cPtP_zDyyYBryhpHiTEuNMxlYvTjaKErYo9cMyyPLI4", "4OVA92NFTg8aWMyzsNIOdC6bOvRQbquRml54tJZyUGo"],
  },
  metadataBase: new URL("https://prodevopz.jobsio.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ProDevOpz | Software Development & Technology Company",
    description:
      "ProDevOpz is a custom software development and technology company building scalable web applications, mobile apps, AI solutions, and software products including Bilkit.",
    url: "https://prodevopz.jobsio.in",
    siteName: "ProDevOpz",
    locale: "en_IN",
    type: "website",
    images: [ogImage("We build software that ships.", "Web · Mobile · AI · Cloud — ProDevOpz")],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProDevOpz | Software Development & Technology Company",
    description:
      "ProDevOpz is a custom software development and technology company building scalable web applications, mobile apps, AI solutions, and software products including Bilkit.",
    images: [ogImage("We build software that ships.", "Web · Mobile · AI · Cloud — ProDevOpz").url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`h-full antialiased ${inter.variable} ${tight.variable} ${instrument.variable} ${mono.variable}`}
    >
      <body className="min-h-full flex flex-col bg-[#060608] text-[#f4f4f6] relative">
        <SmoothScroll />
        <div className="grain" aria-hidden />
        <div className="aurora-bg" aria-hidden>
          <div className="aurora-glow-1" />
          <div className="aurora-glow-2" />
          <div className="aurora-glow-3" />
        </div>

        <Navbar />
        <main className="flex-grow flex flex-col relative z-10 pt-24">
          {children}
        </main>
        <AIChatbot />
        <Footer />
      </body>
    </html>
  );
}
