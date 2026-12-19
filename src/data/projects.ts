export type ProjectCategory =
  | "All"
  | "Web Development"
  | "Mobile Applications"
  | "Software Solutions"
  | "E-commerce";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  label: "Demonstration Concept";
  image: string;
  shortDescription: string;
  technologies: string[];
  challenge: string;
  solution: string;
  outcomes: string[];
  featured: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Development",
  "Mobile Applications",
  "Software Solutions",
  "E-commerce",
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "enterprise-operations-erp",
    slug: "enterprise-erp-operations-hub",
    title: "Enterprise ERP & Operations Hub",
    category: "Software Solutions",
    label: "Demonstration Concept",
    image: "/images/project-erp.jpg",
    shortDescription:
      "A unified multi-department resource planning, procurement, and operational management platform designed for multi-site organizations.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST APIs"],
    challenge:
      "Mid-sized and multi-location enterprises often operate across disconnected spreadsheets, regional accounting tools, and delayed inventory reports.",
    solution:
      "Engineered a modular ERP application blueprint featuring role-based operational dashboards, real-time stock synchronization, purchase approvals, and exportable audit trails.",
    outcomes: [
      "Centralized visibility across procurement, inventory, and finance workflows",
      "Role-based access controls designed for multi-branch collaboration",
      "API-first software architecture enabling clean integration with external partners",
    ],
    featured: true,
  },
  {
    id: "cross-platform-fintech-companion",
    slug: "cross-platform-wealth-and-treasury-mobile-app",
    title: "Cross-Platform FinTech & Treasury Companion",
    category: "Mobile Applications",
    label: "Demonstration Concept",
    image: "/images/project-mobile-fintech.jpg",
    shortDescription:
      "A sleek iOS and Android mobile application concept delivering real-time cashflow visibility, approval workflows, and biometric security.",
    technologies: ["React Native", "TypeScript", "Node.js", "REST APIs", "PostgreSQL"],
    challenge:
      "Distributed decision-makers need secure, responsive mobile access to approvals, cashflow summaries, and alerts without compromising usability.",
    solution:
      "Built a clean cross-platform mobile interface paired with token-hardened backend APIs, instant notifications, and clear visual hierarchy for complex financial cards.",
    outcomes: [
      "Unified codebase supporting consistent iOS and Android experiences",
      "Streamlined multi-step approval workflows designed for on-the-go executives",
      "Modular chart and card system engineered for high readability on mobile screens",
    ],
    featured: true,
  },
  {
    id: "headless-global-commerce-platform",
    slug: "headless-b2b-b2c-global-commerce-platform",
    title: "Headless B2B & B2C Global Commerce Portal",
    category: "E-commerce",
    label: "Demonstration Concept",
    image: "/images/project-ecommerce.jpg",
    shortDescription:
      "A fast, responsive omnichannel storefront architecture supporting regional catalogs, tiered B2B pricing, and integrated fulfillment sync.",
    technologies: ["Next.js", "Tailwind CSS", "Stripe / Payment APIs", "Headless CMS", "PostgreSQL"],
    challenge:
      "Growing retail and wholesale brands struggle with sluggish storefront templates and manual synchronization between web orders and warehouse inventory.",
    solution:
      "Architected a server-rendered storefront with instant catalog filtering, multi-currency checkout readiness, and webhook-driven inventory and order updates.",
    outcomes: [
      "Fast page loads and responsive product discovery across desktop and mobile",
      "Clean separation between merchandising CMS and transactional checkout APIs",
      "Integrated order lifecycle tracking ready for warehouse and ERP systems",
    ],
    featured: true,
  },
  {
    id: "corporate-web-and-client-portal",
    slug: "enterprise-corporate-web-and-client-portal",
    title: "Enterprise Corporate Web & Client Portal",
    category: "Web Development",
    label: "Demonstration Concept",
    image: "/images/remote-engineering.jpg",
    shortDescription:
      "A multi-region corporate web experience and authenticated client resource hub built for international B2B credibility and SEO visibility.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Schema.org SEO", "PostgreSQL"],
    challenge:
      "B2B organizations expanding internationally need a fast, accessible digital flagship that serves both public marketing and gated client documentation.",
    solution:
      "Combined semantic server-rendered web pages, structured Schema.org metadata, and a clean document portal backed by modern authentication and editorial workflows.",
    outcomes: [
      "Search-friendly URL structure, Open Graph metadata, and XML sitemap readiness",
      "Accessible, responsive layout patterns across all viewport sizes",
      "Cohesive digital presence blending editorial clarity with enterprise trust",
    ],
    featured: true,
  },
];
