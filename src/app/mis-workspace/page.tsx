import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/MotionPrimitives";
import { HeroVisual } from "@/components/HeroVisual";
import { PageHero } from "@/components/PageHero";
import { getServiceBySlug, siteContent } from "@/content/site";

const reportingService = getServiceBySlug("mis-reporting");

export const metadata: Metadata = {
  title: "MIS Workspace",
  description:
    "Illustrative MIS dashboard preview with synthetic data. This is not a live or client workspace.",
  alternates: { canonical: "/mis-workspace" },
  openGraph: {
    title: `MIS Workspace | ${siteContent.brand.name}${siteContent.mode === "demo" ? " Demo" : ""}`,
    description: "Illustrative dashboard preview using synthetic data; not a live client system.",
    url: "/mis-workspace",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function MISWorkspacePage() {
  if (!reportingService) notFound();
  const isDemo = siteContent.mode === "demo";

  return (
    <>
      <PageHero
        eyebrow={isDemo ? "DEMO PRODUCT PREVIEW · SYNTHETIC DATA" : "ILLUSTRATIVE WORKSPACE"}
        title="MIS Workspace"
        description="Explore a sample management reporting interface. Every figure, chart and status is illustrative—not connected to a live account or client system."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "MIS Workspace" }]}
      />

      <section className="py-12 sm:py-16">
        <div className="premium-container grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:px-8">
          <FadeIn>
            <p className="kicker text-brand-primary">A synthetic data demonstration</p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              A closer look at the reporting view
            </h2>
            <p className="mt-4 leading-7 text-brand-secondary-text">
              The preview combines sample financial summary tiles, an illustrative trend chart and example workflow statuses. It is provided to show a possible interface structure only.
            </p>
            <div className="mt-6 rounded-xl border border-brand-secondary/35 bg-brand-cta-text/40 p-4 text-sm leading-6 text-brand-primary">
              <strong>DEMO ONLY:</strong> No live business, client, financial or operational data is shown.
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <HeroVisual />
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-brand-secondary/20 bg-white py-14 sm:py-18">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="kicker text-brand-primary">Illustrative reporting areas</p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
                Views built around agreed definitions
              </h2>
              <p className="mt-4 text-sm leading-7 text-brand-secondary-text">
                The sample scope below is drawn from the MIS &amp; Financial Reporting service description. Actual availability and requirements are unconfirmed.
              </p>
            </div>
            <ol className="divide-y divide-brand-secondary/25 border-y border-brand-secondary/25">
              {reportingService.highlights.slice(0, 3).map((highlight, index) => (
                <li key={highlight} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]">
                  <span className="text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-sm font-semibold leading-6 text-brand-text">{highlight}</p>
                </li>
              ))}
            </ol>
          </FadeIn>
          <FadeIn className="mt-10 flex flex-col gap-3 border-t border-brand-secondary/25 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-brand-secondary-text">
              Reporting frequency, inputs, access and deliverables must be agreed and verified before any real implementation.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={reportingService.href}
                className="button-premium inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-secondary/40 bg-white px-4 py-2.5 text-sm font-bold text-brand-primary hover:border-brand-primary"
              >
                Reporting service details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="button-premium inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-brand-cta-text hover:bg-brand-hover"
              >
                {isDemo ? "Try the contact demo" : "Contact us"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
