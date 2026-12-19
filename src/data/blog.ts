export interface BlogPost {
  slug: string;
  title: string;
  category:
    | "Software Engineering"
    | "Web Development"
    | "Mobile Engineering"
    | "E-commerce Engineering";
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "designing-maintainable-custom-software-for-growing-enterprises",
    title: "Designing Maintainable Custom Software for Growing Enterprises",
    category: "Software Engineering",
    readTime: "5 min read",
    publishedLabel: "Digital Engineering Brief",
    excerpt:
      "How modular domain boundaries, clean API contracts, and pragmatic testing help growing businesses avoid costly software rewrites.",
    sections: [
      {
        heading: "Why Architecture Decisions Outlive Initial Launches",
        body: [
          "When organizations invest in custom software, the first release is only the beginning. Over the next several years, business rules evolve, regional compliance requirements shift, and new partner integrations become essential.",
          "Systems built around clear domain modules and well-typed API contracts adapt smoothly to these changes without requiring disruptive full-scale rewrites.",
        ],
      },
      {
        heading: "Practical Principles We Apply at indO.Tamil Technologies",
        body: [
          "We favor clean relational data modeling, explicit validation boundaries at every API edge, and automated verification for core business flows.",
          "Equally important is transparent documentation so internal teams or future collaborators can work on the codebase with confidence.",
        ],
      },
    ],
  },
  {
    slug: "building-fast-seo-engineered-web-platforms-with-nextjs",
    title: "Building Fast, Search-Ready Web Platforms for Global Brands",
    category: "Web Development",
    readTime: "5 min read",
    publishedLabel: "Web Engineering Guide",
    excerpt:
      "Why semantic HTML, server-side rendering, and responsive performance directly drive trust and inbound conversions for B2B websites.",
    sections: [
      {
        heading: "Performance and Structure Work Together",
        body: [
          "A modern corporate website is often the first touchpoint for international buyers. Clean typography, fast initial paint, and intuitive navigation immediately establish credibility.",
        ],
      },
      {
        heading: "Engineering for Accessibility and Search Visibility",
        body: [
          "Using semantic landmarks, structured Schema.org markup, clean canonical URLs, and responsive breakpoints ensures every visitor and search crawler experiences your platform consistently.",
        ],
      },
    ],
  },
  {
    slug: "cross-platform-mobile-architecture-for-business-apps",
    title: "Choosing the Right Architecture for Business Mobile Applications",
    category: "Mobile Engineering",
    readTime: "4 min read",
    publishedLabel: "Mobile Engineering Brief",
    excerpt:
      "Key engineering considerations when building dependable Android and iOS applications backed by shared business APIs.",
    sections: [
      {
        heading: "Unified Codebases Without Sacrificing Polish",
        body: [
          "Cross-platform frameworks allow teams to deliver consistent features across iOS and Android simultaneously while keeping native device integrations reliable and responsive.",
        ],
      },
      {
        heading: "Designing Resilient Mobile Backend APIs",
        body: [
          "Mobile experiences depend heavily on clean, lightweight API contracts, secure token handling, and graceful offline or low-connectivity behavior.",
        ],
      },
    ],
  },
  {
    slug: "engineering-high-conversion-b2b-and-b2c-ecommerce-portals",
    title: "Engineering High-Conversion B2B and B2C E-commerce Platforms",
    category: "E-commerce Engineering",
    readTime: "5 min read",
    publishedLabel: "Commerce Engineering Brief",
    excerpt:
      "How clean storefront engineering, fast catalog filtering, and real-time ERP inventory sync remove friction from online commerce.",
    sections: [
      {
        heading: "Speed From Catalog Discovery to Checkout",
        body: [
          "Every extra second during product filtering or checkout introduces avoidable drop-off. Decoupled, fast-rendering storefronts keep shoppers moving smoothly from browsing to payment.",
        ],
      },
      {
        heading: "Connecting Storefronts With Core Business Systems",
        body: [
          "Integrating online orders, tax calculation, regional currencies, and warehouse stock counts directly into your internal software eliminates error-prone manual updates.",
        ],
      },
    ],
  },
];
