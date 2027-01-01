import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteContent } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = getSiteUrl();
const isDemo = siteContent.mode === "demo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteContent.brand.name} — ${siteContent.brand.tagline}${isDemo ? " | DEMO" : ""}`,
    template: `%s | ${siteContent.brand.name}${isDemo ? " · DEMO" : ""}`,
  },
  description: isDemo
    ? "DEMO ONLY — sample India-focused positioning for SHANIQ GROUP. Not production business information."
    : siteContent.brand.tagline,
  alternates: { canonical: "/" },
  robots: isDemo
    ? { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } }
    : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${siteContent.brand.name}${isDemo ? " (DEMO)" : ""}`,
    title: `${siteContent.brand.name} — ${siteContent.brand.tagline}${isDemo ? " | DEMO" : ""}`,
    description: isDemo ? "DEMO ONLY — not for production or public business claims." : siteContent.brand.tagline,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SHANIQ GROUP India website demo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.brand.name}${isDemo ? " | DEMO" : ""}`,
    description: isDemo ? "DEMO ONLY — not production business information." : siteContent.brand.tagline,
    images: ["/opengraph-image"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteContent.brand.name,
  url: siteUrl,
  description: isDemo ? "DEMO ONLY — sample website content." : siteContent.brand.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const safeJsonLd = JSON.stringify(organizationSchema).replace(/</g, "\\u003c");

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-brand-background text-brand-text antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
        {isDemo && (
          <div className="bg-brand-text px-4 py-2 text-center text-xs font-medium text-white">
            DEMO ONLY · SAMPLE CONTENT · NOT FOR PRODUCTION OR REAL ENQUIRIES
          </div>
        )}
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
