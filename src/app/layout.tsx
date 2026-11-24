import type { Metadata } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import { SERVICE_DIRECTORY, siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Custom Web, Mobile App & AI Automation Agency`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Zevenly Studio engineers high-converting Next.js websites, iOS & Android mobile apps, custom SaaS platforms, AI voice calling agents, and end-to-end workflow automations.",
  keywords: [
    "Zevenly",
    "Zevenly Studio",
    "AI automation agency",
    "AI voice calling agents",
    "custom web development",
    "Next.js development agency",
    "mobile app development",
    "React Native development",
    "custom SaaS development",
    "software engineering studio",
    "software agency Islamabad",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
  },
  icons: {
    icon: [
      { url: "/icon", type: "image/png", sizes: "96x96" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Custom Web, Mobile App & AI Automation Agency`,
    description: siteConfig.heroHeadline,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Custom Web, Mobile App & AI Automation Agency`,
    description: siteConfig.heroHeadline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const allCapabilities = SERVICE_DIRECTORY.flatMap((group) => group.items);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Zevenly Studio",
      alternateName: ["Zevenly", "Zevenly Studio Agency"],
      url: siteConfig.url,
    },
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${siteConfig.url}/#organization`,
      name: "Zevenly Studio",
      alternateName: "Zevenly",
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/icon`,
        width: 96,
        height: 96,
      },
      founder: {
        "@type": "Person",
        name: "Moazan Tahir",
      },
      email: siteConfig.contactEmail,
      telephone: siteConfig.displayPhone,
      description:
        "Zevenly Studio (Zevenly) is a custom web development, mobile app engineering, and AI automation agency specializing in Next.js web platforms, iOS and Android apps, custom SaaS, and AI voice calling agents.",
      slogan: siteConfig.tagline,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Islamabad",
        addressRegion: "ICT",
        addressCountry: "PK",
      },
      areaServed: "Worldwide",
      sameAs: [
        // Jab yeh profiles bana lo toh unke exact URLs yahan daal dena:
        // "https://www.linkedin.com/company/zevenly-studio",
        // "https://github.com/zevenly-studio",
        // "https://x.com/zevenlystudio",
      ],
      knowsAbout: allCapabilities,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering & AI Capabilities",
        itemListElement: SERVICE_DIRECTORY.map((group) => ({
          "@type": "OfferCatalog",
          name: group.category,
          itemListElement: group.items.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service,
            },
          })),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Zevenly Studio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Zevenly Studio (also referred to as Zevenly) is a software engineering and AI automation agency that builds custom Next.js websites, iOS and Android mobile applications, SaaS platforms, AI voice calling agents, and end-to-end business workflow automations.",
          },
        },
        {
          "@type": "Question",
          name: "What services does Zevenly offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Zevenly Studio offers custom web development, cross-platform and native mobile app engineering, multi-tenant SaaS development, autonomous AI agents, 24/7 AI voice calling systems, and CRM/ERP workflow integrations.",
          },
        },
      ],
    },
  ];

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${syne.variable}`}
    >
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}