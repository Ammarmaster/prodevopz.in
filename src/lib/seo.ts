// Shared SEO helpers.

export const SITE_URL = "https://prodevopz.jobsio.in";

// URL of the generated, branded share image for a page.
export function ogImage(title: string, sub?: string) {
  const q = new URLSearchParams({ title });
  if (sub) q.set("sub", sub);
  return { url: `/api/og?${q.toString()}`, width: 1200, height: 630, alt: title };
}

// Metadata for private pages (dashboards, documents, admin): keep them out of search.
export const noIndex = { robots: { index: false, follow: false, nocache: true } } as const;
