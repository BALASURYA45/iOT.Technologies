export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  capabilities: string[];
  whatItIs: string;
  challengesSolved: string[];
  approach: string;
  benefits: string[];
  technologies: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "custom-software",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Tailored business applications, CRM/ERP platforms, management portals, and resilient APIs engineered around your exact operations.",
    icon: "Code2",
    capabilities: [
      "Business applications",
      "Enterprise software",
      "CRM and ERP systems",
      "Custom management platforms",
      "API development and integrations",
    ],
    whatItIs:
      "End-to-end digital engineering of proprietary software systems designed specifically for your organizational workflows, security standards, and long-term scalability.",
    challengesSolved: [
      "Disconnected spreadsheets and fragmented legacy tools slowing down teams",
      "Rigid off-the-shelf software that forces inefficient operational workarounds",
      "Data silos between finance, operations, sales, and partner portals",
    ],
    approach:
      "We map your core domain logic first, design clean modular APIs and relational schemas, and deliver in transparent sprint increments with automated test coverage.",
    benefits: [
      "Full ownership of intellectual property and product roadmap",
      "Streamlined cross-departmental workflows and operational reporting",
      "Modular software architecture ready for future integrations",
    ],
    technologies: ["TypeScript", "Node.js", "Python", "PostgreSQL", "GraphQL / REST", "Docker"],
  },
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "High-performance corporate websites, custom web applications, CMS platforms, and SEO-engineered digital flagships.",
    icon: "Globe",
    capabilities: [
      "Corporate websites",
      "Business websites",
      "Landing pages",
      "CMS-based websites",
      "Custom web applications",
    ],
    whatItIs:
      "Modern, responsive, and search-optimized web platforms engineered for international credibility, speed, accessibility, and conversion.",
    challengesSolved: [
      "Slow, outdated websites that undermine brand trust with global buyers",
      "Inflexible templates that restrict content publishing and SEO growth",
      "Poor mobile usability and low conversion on key service pages",
    ],
    approach:
      "We combine server-rendered web architectures, structured semantic markup, and clean responsive interfaces to build fast, maintainable web applications.",
    benefits: [
      "Strong first impression with enterprise-grade visual polish",
      "Clean technical SEO architecture and fast page-load performance",
      "Accessible, responsive layouts across desktop, tablet, and mobile",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Headless CMS", "REST APIs"],
  },
  {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Native and cross-platform Android & iOS applications backed by secure, scalable mobile APIs and ongoing maintenance.",
    icon: "Smartphone",
    capabilities: [
      "Android applications",
      "iOS applications",
      "Cross-platform applications",
      "Mobile backend development",
      "App maintenance and upgrades",
    ],
    whatItIs:
      "Reliable, intuitive mobile applications engineered for smooth performance, offline resilience, and seamless integration with your web and business systems.",
    challengesSolved: [
      "Inconsistent user experiences across iOS and Android devices",
      "High maintenance overhead from duplicated mobile codebases",
      "Mobile bottlenecks caused by fragile or unoptimized backend APIs",
    ],
    approach:
      "We align mobile flows with platform guidelines, build shared or native codebases tailored to performance needs, and harden backend synchronization.",
    benefits: [
      "Faster time-to-market across iOS and Android",
      "Consistent brand experience and responsive touch ergonomics",
      "Structured release pipelines and ongoing OS compatibility updates",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Node.js", "PostgreSQL"],
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortDescription:
      "Conversion-focused digital storefronts, multi-currency checkout flows, B2B/B2C portals, and integrated inventory platforms.",
    icon: "ShoppingBag",
    capabilities: [
      "Custom online storefronts",
      "Headless commerce architecture",
      "Payment gateway and tax integrations",
      "Inventory, order, and ERP synchronization",
      "B2B & B2C commerce portals",
    ],
    whatItIs:
      "Scalable online commerce systems tailored for B2C brands and B2B distributors looking for speed, merchandising flexibility, and operational integration.",
    challengesSolved: [
      "Slow storefront themes hurting checkout completion rates",
      "Manual order and inventory updates between storefront and warehouse",
      "Limited support for regional currencies, B2B pricing, or custom catalogs",
    ],
    approach:
      "We engineer fast storefronts paired with secure payment workflows and real-time API synchronization into your fulfillment and accounting stack.",
    benefits: [
      "Streamlined buyer journey from product discovery to checkout",
      "Accurate stock and order visibility across channels",
      "Flexible merchandising built for international growth",
    ],
    technologies: ["Next.js Commerce", "Shopify / Custom Storefronts", "Stripe / Payment APIs", "PostgreSQL", "ERP APIs"],
  },
];
