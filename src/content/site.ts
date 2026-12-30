export const site = {
  name: "Fabio Niglio",
  email: "fabioniglio@gmail.com",
  phone: "+49 177 9097968",
  phoneHref: "tel:+491779097968",
  whatsapp: "https://wa.me/491779097968",
  location: "Berlin",
  linkedin: "https://www.linkedin.com/in/fabioniglio/",
  github: "https://github.com/fabioniglio",
} as const;

export const workItems = [
  {
    slug: "archive-research",
    year: "2026",
    tags: ["Angular", "Flask", "PostgreSQL", "OCR"],
  },
  {
    slug: "health-platform",
    year: "2025",
    tags: ["Node.js", "NestJS", "React", "Azure", "MySQL"],
  },
  {
    slug: "silverfriend",
    year: "2025",
    tags: ["React", "Node.js", "Bland.ai", "HubSpot", "n8n"],
  },
  {
    slug: "la-moda-me",
    year: "2025",
    tags: ["Shopify", "Liquid", "OpenAI", "n8n"],
  },
  {
    slug: "membership-pricing",
    year: "2026",
    tags: ["Salesforce", "Apex", "LWC", "Batch Apex"],
  },
] as const;

export type WorkSlug = (typeof workItems)[number]["slug"];

export function isWorkSlug(value: string): value is WorkSlug {
  return workItems.some((item) => item.slug === value);
}

export const capabilityKeys = [
  "salesforce",
  "products",
  "integrations",
  "ai",
  "commerce",
  "delivery",
] as const;

export const skillGroups = [
  {
    key: "salesforce",
    items: ["Salesforce", "Apex", "LWC", "CPQ", "Experience Cloud"],
  },
  {
    key: "dev",
    items: ["React", "Angular", "Node.js", "TypeScript", "NestJS"],
  },
  {
    key: "data",
    items: ["PostgreSQL", "MySQL", "Flask"],
  },
  {
    key: "integrations",
    items: ["Kafka", "HubSpot", "WhatsApp", "REST"],
  },
  {
    key: "ai",
    items: ["OpenAI", "n8n", "Bland.ai"],
  },
  {
    key: "commerce",
    items: ["Shopify", "Liquid"],
  },
  {
    key: "delivery",
    items: ["GitHub Actions", "GitLab", "Azure"],
  },
] as const;

export const experienceItems = [
  {
    key: "nivvos",
    tags: ["Salesforce", "Apex", "LWC", "CPQ"],
    cases: ["membership-pricing"],
  },
  {
    key: "archive",
    tags: ["Angular", "Flask", "PostgreSQL", "OCR"],
    cases: ["archive-research"],
  },
  {
    key: "freelance",
    tags: ["React", "Node.js", "Shopify", "n8n", "OpenAI"],
    cases: ["silverfriend", "health-platform", "la-moda-me"],
  },
  {
    key: "beyonnex",
    tags: ["Salesforce", "Kafka", "CPQ", "GitLab", "Conga"],
    cases: [],
  },
  {
    key: "eigensonne",
    tags: ["Salesforce", "LWC", "Experience Cloud", "GitHub Actions"],
    cases: [],
  },
  {
    key: "pamono",
    tags: ["Salesforce", "Apex", "E-commerce"],
    cases: [],
  },
  {
    key: "meta",
    tags: ["Service Cloud", "Apex", "Flows"],
    cases: [],
  },
  {
    key: "firstdata",
    tags: ["Salesforce", "REST", "Visualforce"],
    cases: [],
  },
  {
    key: "accenture",
    tags: ["Salesforce", "Lightning", "Apex"],
    cases: [],
  },
] as const;
