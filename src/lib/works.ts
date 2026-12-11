// Single source of truth for everything ProDevOpz has built.
// Used by the home page and /portfolio. Edit here, both pages update.

export const BILKIT_PLAY_URL = "https://play.google.com/store/apps/details?id=com.ezbill.app&hl=en_IN";
// App icon served by Google Play's image CDN. Save it as /public/products/bilkit-app-icon.png to self-host.
export const BILKIT_ICON =
  "https://play-lh.googleusercontent.com/pcsb/AEecphajgjkib2t4xZruY22mP8uCNDi25zswIUFkP1vgHjVjHbd_-2RCwnedj0GkizQDHzOqwUimZI0CdrfYsi26Ybdar0RuG4w=s512";

export type Work = {
  slug: string;
  name: string;
  tagline: string;
  desc: string;
  category: string;
  status: "Live" | "Open source" | "In production" | "In development";
  href?: string; // internal page
  external?: string; // live app / repo / npm
  externalLabel?: string;
  icon?: string; // image in /public
  glyph?: string; // fallback text glyph when no icon
  tech: string[];
  highlights: string[];
  metric?: { value: string; label: string };
  playStore?: string; // Google Play listing
  accent: string; // hex used for glow
};

export const flagship: Work[] = [
  {
    slug: "bilkit",
    name: "Bilkit",
    tagline: "Restaurant POS: tables, KOT, GST bills and QR menu in one app",
    desc: "Restaurant billing and management app (formerly EzBill) for restaurants, cafes, hotels, dhabas, bakeries and cloud kitchens. Tables, kitchen display, GST bills, QR ordering, thermal printing and daily sales reports.",
    category: "Android app · Restaurant POS",
    status: "Live",
    href: "/bilkit",
    external: BILKIT_PLAY_URL,
    externalLabel: "Get it on Google Play",
    playStore: BILKIT_PLAY_URL,
    icon: BILKIT_ICON,
    tech: ["Android", "Thermal printing", "AI menu import", "Cloud sync"],
    highlights: ["Tables + KOT + kitchen display", "CGST/SGST bills, UPI split", "QR menu ordering"],
    metric: { value: "58/80 mm", label: "Bluetooth thermal printing" },
    accent: "#ff6b00",
  },
  {
    slug: "sqlite-studio",
    name: "SQLite Studio",
    tagline: "Online SQL compiler and ER diagram visualizer",
    desc: "A browser-native SQL IDE on SQLite WebAssembly. Queries run on the device with no server round trip, schemas turn into live ER diagrams, data exports to CSV or JSON.",
    category: "Developer tool",
    status: "Live",
    href: "/sql-compiler",
    external: "https://sqlcompiler.jobsio.in/",
    externalLabel: "Open the app",
    icon: "/products/sql-compiler-app-icon.jpg",
    tech: ["SQLite WASM", "React", "TypeScript", "Monaco"],
    highlights: ["0 ms server latency", "Auto ER diagrams", "100% client-side"],
    metric: { value: "0 ms", label: "server latency" },
    accent: "#34d399",
  },
  {
    slug: "s1pro",
    name: "S1Pro",
    tagline: "Your phone goes silent where it should, by itself",
    desc: "Geofenced auto-silent for Android. Add a mosque, classroom, office or hospital; the phone mutes on entry and restores sound on exit, with near-zero battery drain.",
    category: "Mobile · Android",
    status: "Live",
    href: "/s1pro",
    icon: "/products/s1pro-app-icon.png",
    tech: ["Kotlin", "Fused Geofencing", "WorkManager"],
    highlights: ["Auto-silent by area", "Restores on exit", "VIP caller exceptions"],
    metric: { value: "Zero-drain", label: "background geofencing" },
    accent: "#3b82f6",
  },
  {
    slug: "toolnest",
    name: "NestTools",
    tagline: "1,000+ free online tools, all in the browser",
    desc: "PDF, converters, salary, developer, student and finance tools in one fast app. 1,021 pre-rendered SEO routes, ⌘K search, and every tool runs client-side.",
    category: "Web platform · SEO",
    status: "Live",
    external: "https://github.com/Ammarmaster/NestTools",
    externalLabel: "View source",
    glyph: "1K",
    tech: ["Next.js 16", "TypeScript", "Tailwind v4"],
    highlights: ["1,021 static routes", "Schema.org on every page", "Zero tracking"],
    metric: { value: "1,000+", label: "working tools" },
    accent: "#a78bfa",
  },
];

export const openSource: Work[] = [
  {
    slug: "devdust",
    name: "devdust",
    tagline: "Find the gigabytes old projects hoard, get them back in seconds",
    desc: "Zero-dependency CLI that finds and clears node_modules, Gradle, Flutter, Rust, Python venvs, .NET, Maven and CocoaPods build junk.",
    category: "CLI · npm",
    status: "Open source",
    external: "https://www.npmjs.com/package/devdust",
    externalLabel: "npm i -g devdust",
    glyph: ">_",
    tech: ["Node.js", "Zero deps", "GitHub Actions CI"],
    highlights: ["10+ ecosystems", "Zero dependencies", "CI tested"],
    accent: "#f87171",
  },
  {
    slug: "yearincode",
    name: "yearincode",
    tagline: "How much of the code you wrote this year still exists?",
    desc: "Offline CLI that reads your git history and shows how much of this year's code survived. Zero dependencies, runs 100% locally.",
    category: "CLI · npm",
    status: "Open source",
    external: "https://www.npmjs.com/package/yearincode",
    externalLabel: "npx yearincode",
    glyph: "{}",
    tech: ["Node.js", "Git internals", "Zero deps"],
    highlights: ["100% offline", "Zero dependencies", "CI tested"],
    accent: "#22d3ee",
  },
];

export const engineered: Work[] = [
  {
    slug: "tapreview",
    name: "TapReview",
    tagline: "NFC + dynamic QR stands that turn visits into Google reviews",
    desc: "Self-activating NFC and QR stands for restaurants, cafes, hotels and retail, with a multi-link customer hub and AI-drafted Google reviews.",
    category: "Hardware + SaaS",
    status: "In production",
    glyph: "NFC",
    tech: ["React", "Edge functions", "AI"],
    highlights: ["Tap-to-review", "Self-activation", "AI review drafts"],
    accent: "#fb923c",
  },
  {
    slug: "retail-hub",
    name: "Retail Hub POS",
    tagline: "Offline-first POS for boutiques, grocery and electronics",
    desc: "Universal retail management on Android phones and tablets. Works offline, syncs to a serverless Postgres backend with row-level security.",
    category: "Mobile · POS",
    status: "In production",
    glyph: "POS",
    tech: ["Flutter", "Supabase", "PostgreSQL RLS"],
    highlights: ["Offline-first", "Multi-store", "Zero-maintenance backend"],
    accent: "#f472b6",
  },
  {
    slug: "autodm",
    name: "AutoDM",
    tagline: "Instagram comment-to-DM automation",
    desc: "Someone comments a keyword, AutoDM replies publicly, sends a DM with a button and checks the follow before delivering the link.",
    category: "SaaS · Marketing",
    status: "In production",
    glyph: "DM",
    tech: ["Next.js", "Meta Graph API", "Queues"],
    highlights: ["Keyword triggers", "Follow-gated links", "Public auto-replies"],
    accent: "#e879f9",
  },
  {
    slug: "nova",
    name: "Nova",
    tagline: "On-device voice assistant for Android",
    desc: "Say “Hey Nova”: calls, messages, apps and web search from a dynamic-island pill. No cloud account and no AI API needed.",
    category: "Mobile · AI",
    status: "In development",
    glyph: "AI",
    tech: ["Kotlin", "On-device speech", "Wake word"],
    highlights: ["Works offline", "Wake word", "Asks before sending"],
    accent: "#60a5fa",
  },
  {
    slug: "storage",
    name: "ProDevOpz Storage",
    tagline: "Understand your storage. Clean smarter.",
    desc: "Cross-platform storage visualizer with treemaps, growth timelines and a 4-tier safety classifier that never touches protected files.",
    category: "Desktop utility",
    status: "In development",
    glyph: "GB",
    tech: ["Cross-platform", "Treemaps", "Safety classifier"],
    highlights: ["4-tier safety", "Treemap view", "Honest projections"],
    accent: "#4ade80",
  },
  {
    slug: "localcare",
    name: "LocalCare",
    tagline: "Doctor and hospital appointments for Tier-2 India",
    desc: "In-person appointment marketplace launching in Athani and Belagavi, Karnataka: discovery, slots and booking for local clinics.",
    category: "Healthtech",
    status: "In development",
    glyph: "+",
    tech: ["Marketplace", "Payments", "Mobile-first"],
    highlights: ["Local-first launch", "Slot booking", "Clinic dashboard"],
    accent: "#2dd4bf",
  },
];

export const services = [
  {
    slug: "web-development",
    title: "Web platforms",
    short: "Web",
    desc: "Next.js and React products built for speed and SEO: SaaS dashboards, marketplaces, portals, and sites that rank.",
    points: ["Next.js · React · Node", "SEO and Core Web Vitals", "Admin panels and dashboards"],
    proof: "NestTools: 1,021 pre-rendered SEO routes",
  },
  {
    slug: "mobile-development",
    title: "Mobile apps",
    short: "Mobile",
    desc: "Android and cross-platform apps with Flutter, React Native and Kotlin. Offline-first, battery-aware and ready for the Play Store.",
    points: ["Flutter · Kotlin · React Native", "Offline sync", "Play Store launch"],
    proof: "S1Pro: zero-drain background geofencing",
  },
  {
    slug: "ai-development",
    title: "AI and automation",
    short: "AI",
    desc: "LLM features, RAG search, support agents and workflow automation that remove manual work from your team.",
    points: ["LLMs · RAG · agents", "Chat and voice assistants", "Workflow automation"],
    proof: "AutoDM and Nova: automation that runs itself",
  },
  {
    slug: "erp-crm-systems",
    title: "ERP, POS and CRM",
    short: "ERP",
    desc: "Billing, inventory, HRMS and CRM systems shaped around how your business actually runs, not the other way round.",
    points: ["GST billing and POS", "Inventory and HRMS", "Multi-branch sync"],
    proof: "Bilkit (on Google Play) and Retail Hub in daily use",
  },
  {
    slug: "cloud-services",
    title: "Cloud and DevOps",
    short: "Cloud",
    desc: "Docker, Kubernetes and CI/CD on AWS, GCP or Azure. Zero-downtime deploys, monitoring and cost control.",
    points: ["Docker · Kubernetes", "CI/CD pipelines", "AWS · GCP · Azure"],
    proof: "Every product we ship runs on our own pipelines",
  },
];

export const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "Flutter", "Kotlin", "React Native", "Python",
  "FastAPI", "PostgreSQL", "Prisma", "Supabase", "Redis", "Docker", "Kubernetes", "AWS",
  "Vercel", "Cloudflare", "OpenAI", "Claude", "LangChain", "WebAssembly", "Tailwind", "Figma",
];
