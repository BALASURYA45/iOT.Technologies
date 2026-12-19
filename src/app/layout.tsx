import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandFull} | Digital Engineering & Software Development`,
    template: `%s | ${SITE_CONFIG.brandFull}`,
  },
  description:
    "indO.Tamil Technologies is a global digital engineering partner specializing in custom software development, website development, mobile apps, and e-commerce platforms. Rooted in Tamil. Driven by Innovation.",
  keywords: [
    "Digital Engineering",
    "Software Development Company",
    "Custom Software Development",
    "Web Development Company",
    "Mobile App Development",
    "E-commerce Development",
    "indO.Tamil Technologies",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandFull,
    title: `${SITE_CONFIG.brandFull} | Engineering Digital Solutions. Empowering Global Businesses.`,
    description:
      "Custom software development, website development, mobile applications, and e-commerce engineering. Rooted in Tamil. Driven by Innovation.",
    images: [
      {
        url: "/images/hero-architecture.jpg",
        width: 1408,
        height: 768,
        alt: "indO.Tamil Technologies — Digital Engineering & Software Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandFull} | Digital Engineering & Software Development`,
    description:
      "Rooted in Tamil. Driven by Innovation. Custom software, web, mobile, and e-commerce engineering.",
    images: ["/images/hero-architecture.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandFull,
    alternateName: SITE_CONFIG.brandShort,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/brand/indotamil-emblem.png`,
    slogan: SITE_CONFIG.tagline,
    description:
      "Global digital engineering partner delivering custom software, website development, mobile applications, and e-commerce platforms.",
    sameAs: [SITE_CONFIG.contact.linkedinUrl],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE_CONFIG.contact.email,
      telephone: SITE_CONFIG.contact.phone,
      availableLanguage: ["English", "Tamil"],
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#06112F] antialiased selection:bg-[#087BEF]/20 selection:text-[#071B5E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#071B5E] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingUtilities />
      </body>
    </html>
  );
}
