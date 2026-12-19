export interface IndustryItem {
  id: string;
  name: string;
  icon: string;
  image: string;
  accent: "blue" | "purple" | "orange";
  introduction: string;
  challenges: string[];
  solutions: string[];
  benefits: string[];
}

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    image: "/images/industries/healthcare.jpg",
    accent: "blue",
    introduction:
      "Digital platforms for clinics, diagnostics providers, and health-tech teams prioritizing usability, data integrity, and secure patient web and mobile workflows.",
    challenges: [
      "Fragmented appointment scheduling and patient intake processes",
      "Disjointed communication between care coordinators and patients",
      "Strict privacy, auditability, and role-based access expectations",
    ],
    solutions: [
      "Patient web portals & telehealth scheduling applications",
      "Practice management and clinical workflow software",
      "Encrypted API integrations and appointment notification portals",
    ],
    benefits: [
      "Reduced administrative bottlenecks at intake and follow-up",
      "Clearer, more accessible web and mobile experiences for patients",
      "Structured access controls and traceable system activity",
    ],
  },
  {
    id: "education",
    name: "Education",
    icon: "GraduationCap",
    image: "/images/industries/education.jpg",
    accent: "purple",
    introduction:
      "Scalable learning web platforms, institutional portals, and mobile assessment apps designed for schools, universities, and EdTech ventures.",
    challenges: [
      "Clunky legacy learning systems with poor mobile engagement",
      "Manual student onboarding, attendance, and progress tracking",
      "Web usability bottlenecks during peak admissions and exams",
    ],
    solutions: [
      "Custom LMS and interactive course delivery web & mobile apps",
      "Student & faculty administration portals with role permissions",
      "Gradebook management software and cohort reporting dashboards",
    ],
    benefits: [
      "Accessible learning experiences across desktop and mobile devices",
      "Streamlined academic administration for educators and staff",
      "Clean, responsive web applications built for reliability",
    ],
  },
  {
    id: "finance-fintech",
    name: "Finance & FinTech",
    icon: "Landmark",
    image: "/images/industries/finance-fintech.jpg",
    accent: "orange",
    introduction:
      "Secure, high-reliability software applications, client portals, and mobile companions for financial services teams and emerging FinTech products.",
    challenges: [
      "Manual reconciliation across payment gateways and ledgers",
      "Complex client onboarding, KYC tracking, and document review",
      "Demand for transparent audit trails and resilient uptime",
    ],
    solutions: [
      "Client portfolio web portals and digital onboarding applications",
      "Custom reconciliation software and financial reporting APIs",
      "Secure mobile companion apps with strict authentication patterns",
    ],
    benefits: [
      "Faster client onboarding with fewer manual review bottlenecks",
      "Reliable transactional data flows with clear audit logging",
      "Modern, trustworthy digital interfaces for global clients",
    ],
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "ShoppingCart",
    image: "/images/industries/retail-ecommerce.jpg",
    accent: "orange",
    introduction:
      "Omnichannel e-commerce platforms, custom storefronts, and inventory management software built for growing retail brands and distributors.",
    challenges: [
      "Disconnected online storefronts and warehouse stock counts",
      "Slow mobile checkout experiences leading to cart drop-off",
      "Manual order routing across multiple fulfillment partners",
    ],
    solutions: [
      "High-speed custom web storefronts & shopping mobile apps",
      "Real-time inventory, catalog, and ERP software synchronization",
      "Integrated order tracking and customer self-service portals",
    ],
    benefits: [
      "Consistent inventory visibility across sales channels",
      "Smoother, mobile-first discovery and checkout journeys",
      "Lower manual overhead in order and return processing",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    image: "/images/industries/manufacturing.jpg",
    accent: "blue",
    introduction:
      "Operational software, production tracking portals, and supplier coordination applications tailored to modern manufacturing teams.",
    challenges: [
      "Reliance on paper logs or spreadsheets on the production floor",
      "Limited real-time visibility into vendor lead times and stock levels",
      "Delayed quality assurance reporting across plant locations",
    ],
    solutions: [
      "Custom ERP modules and production scheduling web applications",
      "Vendor portals for purchase orders and delivery tracking",
      "Tablet and mobile quality inspection and maintenance apps",
    ],
    benefits: [
      "Centralized visibility from raw materials to finished goods",
      "Faster exception handling across procurement and QA",
      "Standardized operational data for leadership planning",
    ],
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: "Truck",
    image: "/images/industries/logistics.jpg",
    accent: "purple",
    introduction:
      "Fleet coordination software, shipment visibility web portals, and driver mobile apps built for supply chain and logistics operators.",
    challenges: [
      "Lack of unified shipment status across carriers and partners",
      "Manual dispatch scheduling and proof-of-delivery paperwork",
      "Time-consuming customer status inquiries and billing delays",
    ],
    solutions: [
      "Real-time shipment tracking web portals and dispatch dashboards",
      "Driver mobile apps for digital proof of delivery and route updates",
      "API integrations with carrier, warehouse, and invoicing software",
    ],
    benefits: [
      "Faster dispatch coordination and reduced paperwork delays",
      "Proactive shipment transparency for business customers",
      "Cleaner alignment between field operations and billing",
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    image: "/images/industries/real-estate.jpg",
    accent: "blue",
    introduction:
      "Property listing websites, custom CRM software, and tenant or owner portals engineered for brokerages, developers, and property managers.",
    challenges: [
      "Generic listing websites that fail to capture and qualify leads effectively",
      "Manual lease tracking, maintenance requests, and document sharing",
      "Disconnected marketing channels and sales follow-up workflows",
    ],
    solutions: [
      "Interactive property search portals with map and filter precision",
      "Custom CRM software and lead management applications",
      "Tenant, owner, and maintenance web & mobile apps",
    ],
    benefits: [
      "Higher-clarity digital showcases for properties and developments",
      "Organized lead pipelines and faster agent responsiveness",
      "Streamlined communication across owners, tenants, and vendors",
    ],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    icon: "Briefcase",
    image: "/images/industries/professional-services.jpg",
    accent: "orange",
    introduction:
      "Client portals, engagement management software, and custom web applications for consultancies, legal practices, accounting firms, and agencies.",
    challenges: [
      "Scattered client communications across email threads and file links",
      "Manual time, milestone, and engagement status reporting",
      "Repetitive document intake and client onboarding tasks",
    ],
    solutions: [
      "Branded client collaboration and document exchange portals",
      "Custom project, billing, and CRM software integrations",
      "Mobile companion portals for approvals and client updates",
    ],
    benefits: [
      "Elevated, organized digital experience for B2B clients",
      "Clearer visibility into project milestones and deliverables",
      "Centralized client records and engagement workflows",
    ],
  },
  {
    id: "startups-technology",
    name: "Startups & Technology Businesses",
    icon: "Rocket",
    image: "/images/industries/startups-technology.jpg",
    accent: "purple",
    introduction:
      "Dedicated digital product engineering, MVP web and mobile builds, and scalable software development for founders and technology companies.",
    challenges: [
      "Turning a product vision into a dependable v1 without over-engineering",
      "Scaling early prototypes cleanly when user adoption accelerates",
      "Balancing rapid feature iteration with security and responsiveness",
    ],
    solutions: [
      "Full-cycle SaaS web & mobile MVP engineering",
      "Custom backend software, multi-tenant APIs, and billing portals",
      "Dedicated digital engineering partnership for ongoing releases",
    ],
    benefits: [
      "Faster path from concept to production-ready software",
      "Clean technical foundations ready for future engineering growth",
      "Flexible product architecture built to iterate with user feedback",
    ],
  },
];
