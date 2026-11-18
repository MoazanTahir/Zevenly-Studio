import type { Metadata } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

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
    default: `${siteConfig.name} — Software Engineering & AI`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.description} ${siteConfig.tagline}`,
  alternates: { canonical: "/" },
  icons: {  
    icon: [
      {
        url: `data:image/svg+xml,${encodeURIComponent(
          `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="9" fill="#111111"/><rect x="7" y="6.5" width="22" height="4.2" rx="2.1" fill="#FAF7F0"/><path d="M26.8 12.8L22.2 16.6" stroke="#D9541E" stroke-width="4" stroke-linecap="round"/><rect x="12" y="15.9" width="12.5" height="4.2" rx="2.1" fill="#D9541E"/><path d="M13.8 19.4L9.2 23.2" stroke="#D9541E" stroke-width="4" stroke-linecap="round"/><rect x="16" y="21.2" width="4" height="3" rx="1.5" fill="#FAF7F0"/><rect x="7" y="25.3" width="22" height="4.2" rx="2.1" fill="#FAF7F0"/></svg>`
        )}`,
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg?v=2",
    apple: "/icon.svg?v=2",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Software Engineering & AI`,
    description: siteConfig.heroHeadline,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Software Engineering & AI`,
    description: siteConfig.heroHeadline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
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