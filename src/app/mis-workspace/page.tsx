import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/MotionPrimitives";
import { MisDashboard } from "@/components/MisDashboard";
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

      <section className="section-y-sm">
        <div className="section-shell">
          <FadeIn className="grid gap-x-14 gap-y-4 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="kicker">A synthetic data demonstration</p>
              <h2 className="heading-2 mt-3">
                A closer look at the reporting view
              </h2>
            </div>
            <p className="text-sm leading-6 text-brand-secondary-text">
              The preview combines sample financial summary tiles, an illustrative trend chart and example workflow statuses. It is provided to show a possible interface structure only.{" "}
              <strong className="text-brand-text">DEMO ONLY: No live business, client, financial or operational data is shown.</strong>
            </p>
          </FadeIn>
          <FadeIn delay={0.08} className="mt-10">
            <MisDashboard />
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-brand-border bg-white section-y-sm">
        <div className="section-shell">
          <FadeIn className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="kicker">Illustrative reporting areas</p>
              <h2 className="heading-2 mt-3">
                Views built around agreed definitions
              </h2>
              <p className="mt-4 text-sm leading-6 text-brand-secondary-text">
                The sample scope below is drawn from the MIS &amp; Financial Reporting service description. Actual availability and requirements are unconfirmed.
              </p>
            </div>
            <ol className="divide-y divide-brand-border border-y border-brand-border">
              {reportingService.highlights.slice(0, 3).map((highlight, index) => (
                <li key={highlight} className="flex items-center gap-4 py-5">
                  <span className="number-chip">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-sm font-semibold leading-6 text-brand-text">{highlight}</p>
                </li>
              ))}
            </ol>
          </FadeIn>
          <FadeIn className="mt-10 flex flex-col gap-3 border-t border-brand-border pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-brand-secondary-text">
              Reporting frequency, inputs, access and deliverables must be agreed and verified before any real implementation.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:mt-0 sm:flex-row">
              <Link
                href={reportingService.href}
                className="btn btn-secondary"
              >
                Reporting service details
                <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn btn-primary"
              >
                {isDemo ? "Try the contact demo" : "Contact us"}
                <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
