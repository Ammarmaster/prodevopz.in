import type { MetadataRoute } from "next";

const PRIVATE = ["/admin", "/admin/", "/client", "/internship/dashboard", "/internship/certificate", "/internship/lor", "/internship/offer-letter"];

// Search engines and AI assistants are welcome on every public page:
// being quoted correctly by ChatGPT, Claude, Perplexity and Gemini is part of the goal.
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended",
  "Bingbot", "CCBot", "Meta-ExternalAgent", "DuckAssistBot", "YouBot", "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: PRIVATE },
    ],
    sitemap: "https://prodevopz.jobsio.in/sitemap.xml",
    host: "https://prodevopz.jobsio.in",
  };
}
