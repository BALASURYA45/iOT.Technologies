export const SITE_CONFIG = {
  brandShort: "indO.Tamil",
  brandFull: "indO.Tamil Technologies",
  tagline: "Rooted in Tamil. Driven by Innovation.",
  positioning: "A Global Digital Engineering & Software Services Partner.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://indotamil.example.com",
  contact: {
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      "indo.tamiltechnologies@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 9750009955",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+919750009955",
    whatsappDisplay: "+91 9750009955",
    linkedinUrl:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/indotamil-technologies-820352457",
    githubUrl: "https://github.com/",
    xUrl: "https://x.com/",
    officeLocation:
      "Remote Freelancing Service — Currently operating remotely with no specific physical office location.",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/our-work" },
    { label: "Contact", href: "/contact" },
  ],
  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/our-work" },
    { label: "Insights & Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE_CONFIG.contact.email
)}&su=${encodeURIComponent("Project Inquiry - indO.Tamil Technologies")}`;

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Client-Focused Approach",
    description:
      "Every engagement begins with understanding your commercial goals, end users, and operational constraints.",
    icon: "Users",
  },
  {
    title: "Tailored Software Solutions",
    description:
      "Purpose-built digital products engineered around your workflows rather than forcing rigid off-the-shelf templates.",
    icon: "Sliders",
  },
  {
    title: "Quality-Driven Development",
    description:
      "Disciplined code reviews, automated testing pipelines, and strict engineering standards across every release.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear milestone visibility, structured sprint demos, and direct collaboration with engineering leads.",
    icon: "MessageSquareCode",
  },
  {
    title: "Scalable & Secure Architecture",
    description:
      "Clean, modular software foundations built with security best practices and room for global growth.",
    icon: "Lock",
  },
  {
    title: "On-Time Project Delivery",
    description:
      "Predictable execution backed by milestone tracking, risk mitigation, and realistic engineering roadmaps.",
    icon: "Clock",
  },
  {
    title: "Long-Term Technical Support",
    description:
      "Dedicated post-launch monitoring, performance tuning, feature evolution, and ongoing software maintenance.",
    icon: "LifeBuoy",
  },
  {
    title: "Global Collaboration Mindset",
    description:
      "Structured workflows designed for seamless coordination across time zones, cultures, and international teams.",
    icon: "Globe",
  },
] as const;

export const DEVELOPMENT_PROCESS = [
  {
    step: "01",
    title: "Discover",
    summary: "Understand the business requirements.",
    detail:
      "Deep-dive stakeholder discussions, domain mapping, and requirement scoping to align software delivery with measurable business outcomes.",
  },
  {
    step: "02",
    title: "Plan & Architect",
    summary: "Structure the right software blueprint.",
    detail:
      "Data modeling, API architecture blueprints, technology stack selection, and milestone scheduling before coding begins.",
  },
  {
    step: "03",
    title: "Prototype",
    summary: "Map intuitive user journeys.",
    detail:
      "Information architecture, layout flows, and responsive screen specifications built for clarity, accessibility, and conversion.",
  },
  {
    step: "04",
    title: "Develop",
    summary: "Build reliable software.",
    detail:
      "Clean, modular full-stack digital engineering in iterative sprints with continuous integration and transparent code visibility.",
  },
  {
    step: "05",
    title: "Test",
    summary: "Ensure quality and performance.",
    detail:
      "Functional, integration, security, cross-device responsiveness, and load verification prior to production release.",
  },
  {
    step: "06",
    title: "Deploy & Support",
    summary: "Launch and continuously maintain.",
    detail:
      "Smooth production launch, team handover, and long-term maintenance, upgrades, and feature enhancements.",
  },
] as const;
