import type { Metadata } from "next";
import { ogImage } from "@/lib/seo";

// Careers page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Careers: Software Jobs at ProDevOpz",
  description:
    "Join ProDevOpz: open roles in web, mobile, AI and cloud engineering, design and growth. Remote-friendly, product-focused team building Bilkit, S1Pro, SQLite Studio and client products.",
  keywords: ["ProDevOpz careers", "ProDevOpz jobs", "software developer jobs India", "remote developer jobs", "React jobs", "Flutter jobs"],
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers at ProDevOpz",
    description: "Open roles in web, mobile, AI and cloud engineering.",
    url: "https://prodevopz.jobsio.in/careers",
    siteName: "ProDevOpz",
    locale: "en_IN",
    type: "website",
    images: [ogImage("Build products with us", "Careers at ProDevOpz")],
  },
  twitter: { card: "summary_large_image", images: [ogImage("Build products with us", "Careers at ProDevOpz").url] },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
