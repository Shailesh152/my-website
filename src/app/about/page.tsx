import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { siteContent } from "@/content/site";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description: siteContent.mode === "demo"
    ? "DEMO: Sample SHANIQ GROUP positioning and approach for an India-focused business solutions website."
    : siteContent.about.title,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About SHANIQ GROUP${siteContent.mode === "demo" ? " | Demo" : ""}`,
    description: siteContent.mode === "demo"
      ? "DEMO ONLY — sample company positioning, not verified business history."
      : siteContent.about.title,
    url: "/about",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  const isDemo = siteContent.mode === "demo";
  return (
    <>
      <PageHero
        eyebrow={isDemo ? "ABOUT · DEMO CONTENT" : "ABOUT US"}
        title={siteContent.about.title}
        description={isDemo
          ? "A sample introduction for the India website. Company history, team details and credentials are not confirmed."
          : "Learn about the business, its approach and confirmed service capabilities."}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />
      <section className="py-14 sm:py-20">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          {isDemo && (
            <div className="max-w-3xl rounded-xl border border-brand-secondary/40 bg-brand-cta-text/35 p-5 text-sm leading-relaxed text-brand-primary">
              <strong>DEMO ONLY:</strong> The content below is placeholder positioning and must not be treated as verified company information.
            </div>
          )}
          <FadeIn className="mt-10 grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
            <aside>
              <p className="kicker text-brand-primary">Our positioning</p>
              <p className="mt-5 max-w-xs text-2xl font-bold leading-tight tracking-tight text-brand-text">
                Finance operations and technology, considered as one connected system.
              </p>
              <div className="mt-7 h-px w-24 bg-gradient-to-r from-brand-primary to-brand-secondary" />
            </aside>
            <div className="border-l border-brand-secondary/25 pl-6 sm:pl-10">
              <div className="space-y-6 text-base leading-8 text-brand-secondary-text sm:text-lg">
              {siteContent.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-3xl">{paragraph}</p>
              ))}
              </div>
            </div>
          </FadeIn>

          <div className="mt-20 border-t border-brand-secondary/30 pt-10">
            <FadeIn className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
              <div>
                <p className="kicker text-brand-primary">{isDemo ? "Sample principles" : "Our approach"}</p>
                <h2 className="mt-4 max-w-sm text-3xl font-bold tracking-tight text-brand-text">
                  A considered way of working
                </h2>
              </div>
              <div className="divide-y divide-brand-secondary/25 border-y border-brand-secondary/25">
                {siteContent.about.principles.map((principle, index) => (
                  <article
                    key={principle.title}
                    className="group grid gap-4 py-7 sm:grid-cols-[4.25rem_0.65fr_1fr]"
                  >
                    <span className="text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="text-base font-bold text-brand-primary">{principle.title}</h3>
                    <p className="text-sm leading-7 text-brand-secondary-text">{principle.description}</p>
                  </article>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <section className="pb-16 sm:pb-20">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          <FadeIn className="relative overflow-hidden rounded-[1.75rem] border border-brand-secondary/30 bg-brand-footer px-6 py-10 text-brand-footer-text sm:px-10 sm:py-12">
            <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="kicker text-brand-footer-link">{isDemo ? "Demo enquiry experience" : "Start a conversation"}</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  {isDemo ? "See how the enquiry form works" : "Discuss your business requirements"}
                </h2>
                {isDemo && (
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-footer-text/80">
                    The demo validates sample input but does not send or store submissions. Do not enter real personal or confidential information.
                  </p>
                )}
              </div>
              <Link
                href="/contact"
                className="button-premium inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-header-cta px-5 py-3 text-sm font-bold text-brand-cta-text hover:bg-brand-hover"
              >
                {isDemo ? "Open contact demo" : "Contact us"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
