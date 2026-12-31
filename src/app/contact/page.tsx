import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: siteContent.mode === "demo"
    ? "DEMO: Test the SHANIQ GROUP enquiry form. Submissions are not sent or stored."
    : "Contact SHANIQ GROUP to discuss your business requirements.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact SHANIQ GROUP${siteContent.mode === "demo" ? " | Demo" : ""}`,
    description: siteContent.mode === "demo"
      ? "DEMO ONLY — enquiry form testing; no submissions are sent or stored."
      : "Contact SHANIQ GROUP about its business services.",
    url: "/contact",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  const isDemo = siteContent.mode === "demo";
  return (
    <>
      <PageHero
        eyebrow={isDemo ? "CONTACT · DEMO" : "CONTACT"}
        title={siteContent.contact.title}
        description={siteContent.contact.description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <section className="py-12 sm:py-16">
        <div className="premium-container grid gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:px-8">
          <div className="premium-card surface-editorial rounded-[1.25rem] p-5 sm:p-8">
            <h2 className="text-xl font-bold text-brand-text">{isDemo ? "Enquiry form demo" : "Send an enquiry"}</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-secondary-text">
              {isDemo
                ? "Required fields are validated in your browser and again on the server. In demo mode, no form data is emailed, saved, or forwarded."
                : "Share a brief description of your requirements. Please do not submit sensitive financial documents or account details."}
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <aside className="h-fit rounded-[1.25rem] border border-brand-secondary/35 bg-brand-footer p-6 text-brand-footer-text lg:sticky lg:top-24">
            <h2 className="font-bold text-brand-footer-text">
              {isDemo ? "Demo contact details" : "Contact details"}
            </h2>
            <p className="mt-3 break-words text-sm text-brand-footer-text">
              {isDemo ? siteContent.contact.emailNote : (
                <a href={`mailto:${siteContent.brand.email}`} className="underline">{siteContent.brand.email}</a>
              )}
            </p>
            <p className="mt-3 text-sm text-brand-footer-link">
              {isDemo || !siteContent.brand.phoneNumber
                ? siteContent.brand.phoneDisplay
                : <a href={`tel:${siteContent.brand.phoneNumber}`} className="underline">{siteContent.brand.phoneDisplay}</a>}
            </p>
            <p className="mt-3 text-sm text-brand-footer-link">{siteContent.brand.location}</p>
            {!isDemo && siteContent.brand.whatsappNumber && (
              <p className="mt-3 text-sm">
                <a
                  href={`https://wa.me/${siteContent.brand.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Chat on WhatsApp
                </a>
              </p>
            )}
            {isDemo && (
              <p className="mt-4 text-xs leading-relaxed text-brand-footer-link">
                No email, phone or WhatsApp link is active. Do not use these details to contact anyone.
              </p>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
