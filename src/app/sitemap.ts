import type { MetadataRoute } from "next";

const BASE = "https://prodevopz.jobsio.in";

// Every public, indexable page. Private pages (admin, client hub, intern documents)
// are left out on purpose and are noindex.
const SERVICES = [
  "web-development", "mobile-development", "ai-development", "cloud-services", "erp-crm-systems",
  "react-native-development", "flutter-development", "nextjs-development", "nodejs-development",
  "saas-development", "restaurant-erp", "restaurant-pos", "software-testing", "ui-ux-design",
  "custom-software", "startup-development", "api-development",
];

const PAGES: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, freq: "weekly" },
  { path: "/portfolio", priority: 0.9, freq: "weekly" },
  { path: "/bilkit", priority: 0.9, freq: "weekly" },
  { path: "/s1pro", priority: 0.9, freq: "monthly" },
  { path: "/sql-compiler", priority: 0.9, freq: "monthly" },
  { path: "/pricing", priority: 0.8, freq: "monthly" },
  { path: "/about", priority: 0.8, freq: "monthly" },
  { path: "/leadership", priority: 0.7, freq: "monthly" },
  { path: "/leadership/saad-mulla", priority: 0.6, freq: "monthly" },
  { path: "/leadership/ruvaid-shaikh", priority: 0.6, freq: "monthly" },
  { path: "/leadership/vaibhav-yalamalle", priority: 0.6, freq: "monthly" },
  { path: "/founder/ammar-master", priority: 0.7, freq: "monthly" },
  { path: "/founder/jalaluddin-master", priority: 0.7, freq: "monthly" },
  { path: "/internship", priority: 0.8, freq: "weekly" },
  { path: "/careers", priority: 0.7, freq: "weekly" },
  { path: "/blog", priority: 0.7, freq: "weekly" },
  { path: "/verify-certificate", priority: 0.5, freq: "yearly" },
  ...SERVICES.map((s) => ({ path: `/services/${s}`, priority: 0.8, freq: "monthly" as const })),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const out: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: `${BASE}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  // Published blog posts, when the database is reachable.
  try {
    const { db } = await import("@/lib/db");
    const posts = await db.blog.findMany({ where: { published: true }, select: { slug: true, createdAt: true } });
    for (const b of posts) out.push({ url: `${BASE}/blog/${b.slug}`, lastModified: b.createdAt, changeFrequency: "monthly", priority: 0.6 });
  } catch {
    // no database at build time: static pages only
  }
  return out;
}
