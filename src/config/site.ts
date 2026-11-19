export const INTEREST_OPTIONS = [
  "Find the right first step",
  "Build something new",
  "Finish what is stuck",
  "High-Converting Websites",
  "AI Task & Workflow Automation",
  "AI Voice & Calling Agents",
  "iOS & Android Mobile Apps",
  "Custom SaaS Product Build",
  "Business System Integration (ERP & CRM)",
  "Stuck Project Rescue & Launch",
  "Private Company AI Assistant",
  "Live Operations Dashboard",
  "Automated Lead & Sales Pipelines",
  "End-to-End Mobile App Engineering",
  "Native Android App Engineering",
  "Native iOS App Engineering",
  "Cross-Platform Mobile Systems",
  "Flutter & Dart App Architecture",
  "Offline-First Field & Consumer Apps",
  "Bespoke Business Software",
  "Multi-Tenant SaaS Platforms",
  "Headless CMS & Content Engines",
  "Custom CRM & Sales Portals",
  "Enterprise ERP & Operations Suites",
  "High-Speed Next.js Web Platforms",
  "Full-Stack Web Applications",
  "React Native Mobile Ecosystems",
  "E-Commerce & Checkout Platforms",
  "Progressive Web Apps (PWA)",
  "API & Third-Party System Integrations",
  "Custom AI Product Engineering",
  "Autonomous AI Agents",
  "24/7 Voice AI Calling Agents",
  "End-to-End AI Workflow Automation",
  "Context-Aware Support Chatbots",
  "Private Knowledge & RAG Assistants",
  "Product UI/UX & Design Systems",
  "Custom Chrome & Browser Extensions",
  "Interactive WebGL & Motion Interfaces",
  "Figma-to-Production Frontend Systems",
  "Dedicated Mobile App Engineers",
  "Dedicated Flutter Specialists",
  "Dedicated React Native Engineers",
  "Dedicated Node.js & Backend Engineers",
  "Dedicated iOS Swift Engineers",
  "Dedicated Android Kotlin Engineers",
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

export interface ServiceItem {
  id: string;
  code: string;
  tag: string;
  title: string;
  metaLeft: string;
  metaRight: string;
  dark?: boolean;
  summary: string;
  whatsappPrompt: string;
}

export const ZEVENLY_SERVICES: ServiceItem[] = [
  {
    id: "web-platforms",
    code: "MOD // 01",
    tag: "Web",
    title: "High-Converting Websites",
    metaLeft: "Next.js & React",
    metaRight: "Click to inquire ↗",
    summary:
      "Fast, modern websites engineered to turn visitors into qualified leads and paying clients.",
    whatsappPrompt:
      "Hi Zevenly Studio! I'm interested in building a High-Converting Website / Web Platform for my business.",
  },
  {
    id: "ai-automation",
    code: "MOD // 02",
    tag: "AI Ops",
    title: "AI Task & Workflow Automation",
    metaLeft: "Zero Busywork",
    metaRight: "Click to inquire ↗",
    dark: true,
    summary:
      "Eliminate repetitive manual work by automating emails, lead routing, and operations with custom AI.",
    whatsappPrompt:
      "Hi Zevenly Studio! I want to automate our repetitive workflows using Custom AI Automation.",
  },
  {
    id: "ai-calling-agents",
    code: "MOD // 03",
    tag: "Voice AI",
    title: "AI Voice & Calling Agents",
    metaLeft: "24/7 Phone Bots",
    metaRight: "Click to inquire ↗",
    summary:
      "Natural-sounding AI phone agents that answer calls, qualify leads, and book appointments automatically.",
    whatsappPrompt:
      "Hi Zevenly Studio! I'm interested in setting up AI Voice & Calling Agents for our business.",
  },
  {
    id: "mobile-apps",
    code: "MOD // 04",
    tag: "Mobile",
    title: "iOS & Android Mobile Apps",
    metaLeft: "Cross-Platform",
    metaRight: "Click to inquire ↗",
    dark: true,
    summary:
      "Smooth, high-performance mobile apps for iOS and Android built to engage customers on the go.",
    whatsappPrompt:
      "Hi Zevenly Studio! I'd like to discuss developing a Mobile App (iOS & Android).",
  },
  {
    id: "saas-build",
    code: "MOD // 05",
    tag: "SaaS",
    title: "Custom SaaS Product Build",
    metaLeft: "Full-Stack",
    metaRight: "Click to inquire ↗",
    summary:
      "Complete end-to-end SaaS platforms with authentication, subscriptions, user roles, and scalable databases.",
    whatsappPrompt:
      "Hi Zevenly Studio! I'm planning a Custom SaaS Product and need full-stack engineering.",
  },
  {
    id: "erp-crm",
    code: "MOD // 06",
    tag: "Sync",
    title: "Business System Integration",
    metaLeft: "ERP & CRM",
    metaRight: "Click to inquire ↗",
    dark: true,
    summary:
      "Connect your disconnected CRM, ERP, and spreadsheets into one unified, real-time source of truth.",
    whatsappPrompt:
      "Hi Zevenly Studio! We need help unifying and integrating our CRM / ERP business systems.",
  },
  {
    id: "mvp-rescue",
    code: "MOD // 07",
    tag: "Rescue",
    title: "Stuck Project Rescue & Launch",
    metaLeft: "Audit & Ship",
    metaRight: "Click to inquire ↗",
    summary:
      "We fix broken code, clear technical blockers, and take your stalled product across the finish line.",
    whatsappPrompt:
      "Hi Zevenly Studio! We have a stalled MVP/project that needs rescue and a clean launch.",
  },
  {
    id: "private-ai",
    code: "MOD // 08",
    tag: "Private AI",
    title: "Private Company AI Assistant",
    metaLeft: "Internal Docs",
    metaRight: "Click to inquire ↗",
    dark: true,
    summary:
      "A secure internal AI trained strictly on your company SOPs, PDFs, and data—zero public leaks.",
    whatsappPrompt:
      "Hi Zevenly Studio! I'm interested in a Private Company Knowledge AI trained on our internal docs.",
  },
  {
    id: "ops-dashboard",
    code: "MOD // 09",
    tag: "Control",
    title: "Live Operations Dashboard",
    metaLeft: "Real-Time KPIs",
    metaRight: "Click to inquire ↗",
    summary:
      "Custom internal admin panels to monitor live orders, team tasks, inventory, and company KPIs.",
    whatsappPrompt:
      "Hi Zevenly Studio! We need a custom Live Operations Dashboard for our internal team.",
  },
  {
    id: "b2b-pipelines",
    code: "MOD // 10",
    tag: "Growth",
    title: "Automated Lead & Sales Pipelines",
    metaLeft: "B2B Data Sync",
    metaRight: "Click to inquire ↗",
    dark: true,
    summary:
      "Real-time B2B pipelines that capture, enrich, and sync qualified leads straight into your sales workflow.",
    whatsappPrompt:
      "Hi Zevenly Studio! I'd like to set up Real-Time B2B Lead & Sales Pipelines.",
  },
];

export interface ServiceDirectoryGroup {
  code: string;
  category: string;
  items: InterestOption[];
}

export const SERVICE_DIRECTORY: ServiceDirectoryGroup[] = [
  {
    code: "01",
    category: "Mobile applications",
    items: [
      "End-to-End Mobile App Engineering",
      "Native Android App Engineering",
      "Native iOS App Engineering",
      "Cross-Platform Mobile Systems",
      "Flutter & Dart App Architecture",
      "Offline-First Field & Consumer Apps",
    ],
  },
  {
    code: "02",
    category: "Custom software",
    items: [
      "Bespoke Business Software",
      "Multi-Tenant SaaS Platforms",
      "Headless CMS & Content Engines",
      "Custom CRM & Sales Portals",
      "Enterprise ERP & Operations Suites",
    ],
  },
  {
    code: "03",
    category: "Web development",
    items: [
      "High-Speed Next.js Web Platforms",
      "Full-Stack Web Applications",
      "React Native Mobile Ecosystems",
      "E-Commerce & Checkout Platforms",
      "Progressive Web Apps (PWA)",
      "API & Third-Party System Integrations",
    ],
  },
  {
    code: "04",
    category: "Artificial intelligence",
    items: [
      "Custom AI Product Engineering",
      "Autonomous AI Agents",
      "24/7 Voice AI Calling Agents",
      "End-to-End AI Workflow Automation",
      "Context-Aware Support Chatbots",
      "Private Knowledge & RAG Assistants",
    ],
  },
  {
    code: "05",
    category: "Design & extensions",
    items: [
      "Product UI/UX & Design Systems",
      "Custom Chrome & Browser Extensions",
      "Interactive WebGL & Motion Interfaces",
      "Figma-to-Production Frontend Systems",
    ],
  },
  {
    code: "06",
    category: "Extend your team",
    items: [
      "Dedicated Mobile App Engineers",
      "Dedicated Flutter Specialists",
      "Dedicated React Native Engineers",
      "Dedicated Node.js & Backend Engineers",
      "Dedicated iOS Swift Engineers",
      "Dedicated Android Kotlin Engineers",
    ],
  },
];

function sanitizeWhatsAppNumber(raw?: string): string {
  const digits = (raw ?? "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15 ? digits : "923000000000";
}

const validatedWhatsApp = sanitizeWhatsAppNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
);

function sanitizeSiteUrl(raw?: string): string {
  const cleaned = (raw ?? "").trim();
  try {
    return new URL(cleaned).origin;
  } catch {
    return "https://zevenly-studio.vercel.app";
  }
}

export const siteConfig = {
  name:
    process.env.NEXT_PUBLIC_SITE_NAME &&
    !process.env.NEXT_PUBLIC_SITE_NAME.includes("http")
      ? process.env.NEXT_PUBLIC_SITE_NAME
      : "Zevenly Studio",
  tagline: "Engineered for What's Next.",
  heroHeadline: "Less busywork. Better systems. More room for real business.",
  description:
    "Custom AI workflows, calling agents, mobile apps, and scalable business systems.",
  url: sanitizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "zevenlystudio@gmail.com",
  displayPhone: process.env.NEXT_PUBLIC_DISPLAY_PHONE || "+92 328 7124352",
  whatsappNumber: validatedWhatsApp,
  getWhatsAppUrl(prefilledText?: string): string {
    const base = `https://wa.me/${this.whatsappNumber}`;
    return prefilledText
      ? `${base}?text=${encodeURIComponent(prefilledText)}`
      : base;
  },
  illustrativeBenchmarks: {
    auditScore: 98,
    latencyTargetMs: 4.2,
    conversionLiftPct: 24,
    availabilityTargetPct: 100,
    disclaimer: "Illustrative architecture design targets",
  },
} as const;