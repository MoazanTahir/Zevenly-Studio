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
      {
        url: `data:image/svg+xml,${encodeURIComponent(
          `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="9" fill="#111111"/><rect x="7" y="6.5" width="22" height="4.2" rx="2.1" fill="#FAF7F0"/><path d="M26.8 12.8L22.2 16.6" stroke="#D9541E" stroke-width="4" stroke-linecap="round"/><rect x="12" y="15.9" width="12.5" height="4.2" rx="2.1" fill="#D9541E"/><path d="M13.8 19.4L9.2 23.2" stroke="#D9541E" stroke-width="4" stroke-linecap="round"/><rect x="16" y="21.2" width="4" height="3" rx="1.5" fill="#FAF7F0"/><rect x="7" y="25.3" width="22" height="4.2" rx="2.1" fill="#FAF7F0"/></svg>`
        )}`,
        type: "image/svg+xml",
      },
      {
        url: "/icon.svg?v=2",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg?v=2",
    apple: "/icon.svg?v=2",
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg?v=2`,
    email: siteConfig.contactEmail,
    telephone: siteConfig.displayPhone,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressRegion: "ICT",
      addressCountry: "PK",
    },
    areaServed: "Worldwide",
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
  };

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