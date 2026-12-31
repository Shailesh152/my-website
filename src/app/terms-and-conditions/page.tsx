import type { Metadata } from "next";
import { LegalDraftPage } from "@/components/LegalDraftPage";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: siteContent.mode === "demo"
    ? "DEMO DRAFT — terms and conditions content for development only; not approved for production."
    : "Terms and conditions for SHANIQ GROUP website and services.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: `Terms & Conditions | SHANIQ GROUP${siteContent.mode === "demo" ? " Demo" : ""}`,
    description: siteContent.mode === "demo" ? "DEMO DRAFT — not approved for production." : "Terms and conditions for SHANIQ GROUP.",
    url: "/terms-and-conditions",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function TermsPage() {
  return <LegalDraftPage {...siteContent.legal.terms} />;
}
