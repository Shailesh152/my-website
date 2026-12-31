import type { Metadata } from "next";
import { LegalDraftPage } from "@/components/LegalDraftPage";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: siteContent.mode === "demo"
    ? "DEMO DRAFT — privacy policy content for development only; not approved for production."
    : "Privacy information for SHANIQ GROUP website enquiries.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | SHANIQ GROUP${siteContent.mode === "demo" ? " Demo" : ""}`,
    description: siteContent.mode === "demo" ? "DEMO DRAFT — not approved for production." : "Privacy information for SHANIQ GROUP.",
    url: "/privacy-policy",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function PrivacyPolicyPage() {
  return <LegalDraftPage {...siteContent.legal.privacy} />;
}
