import type { Metadata } from "next";
import { CtaPanel } from "@/components/CtaPanel";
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
        tone="violet"
      />
      <section className="section-y-sm">
        <div className="section-shell">
          {isDemo && (
            <div className="demo-note max-w-3xl p-4 sm:p-5 text-sm leading-relaxed">
              <strong>DEMO ONLY:</strong> The content below is placeholder positioning and must not be treated as verified company information.
            </div>
          )}
          <FadeIn className="mt-10 grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
            <aside>
              <p className="kicker">Our positioning</p>
              <p className="heading-3 mt-3 max-w-xs font-heading">
                Finance operations and technology, considered as one connected system.
              </p>
              <div className="mt-6 h-1 w-12 rounded-full bg-brand-coral" />
            </aside>
            <div className="premium-card p-6 sm:p-10">
              <div className="lead space-y-5">
              {siteContent.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-3xl">{paragraph}</p>
              ))}
              </div>
            </div>
          </FadeIn>

          <div className="mt-14 border-t border-brand-border pt-14 sm:mt-18 sm:pt-18">
            <FadeIn className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
              <div>
                <p className="kicker">{isDemo ? "Sample principles" : "Our approach"}</p>
                <h2 className="heading-2 mt-3 max-w-sm">
                  A considered way of working
                </h2>
              </div>
              <div className="grid gap-4">
                {siteContent.about.principles.map((principle, index) => (
                  <article key={principle.title} className="premium-card flex gap-5 p-6">
                    <span className="number-chip">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-bold text-brand-text">{principle.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-brand-secondary-text">{principle.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <CtaPanel
        kicker={isDemo ? "Demo enquiry experience" : "Start a conversation"}
        title={isDemo ? "See how the enquiry form works" : "Discuss your business requirements"}
        description={isDemo
          ? "The demo validates sample input but does not send or store submissions. Do not enter real personal or confidential information."
          : undefined}
        label={isDemo ? "Open contact demo" : "Contact us"}
      />
    </>
  );
}
