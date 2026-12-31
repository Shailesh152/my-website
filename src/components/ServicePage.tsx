import Link from "next/link";
import { ArrowRight, Check, Calculator, ChartNoAxesCombined, FileCheck2, Workflow, Code2 } from "lucide-react";
import type { ServicePageContent } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { siteContent } from "@/content/site";
import { FadeIn } from "@/components/MotionPrimitives";

export function ServicePage({ service }: { service: ServicePageContent }) {
  const isDemo = siteContent.mode === "demo";
  const iconMap = {
    "accounting-bookkeeping": Calculator,
    "gst-taxation": FileCheck2,
    "mis-reporting": ChartNoAxesCombined,
    "finance-automation": Workflow,
    "business-technology": Code2,
  };
  const ServiceIcon = iconMap[service.slug as keyof typeof iconMap] ?? Calculator;
  const isTechnology = service.slug === "finance-automation" || service.slug === "business-technology";
  return (
    <>
      <PageHero
        eyebrow={isDemo ? `DEMO SERVICE · ${service.navLabel}` : service.navLabel}
        title={service.title}
        description={service.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/#services" },
          { label: service.navLabel },
        ]}
      />

      <section className="overflow-hidden py-14 sm:py-20">
        <div className="premium-container grid gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:px-8">
          <div className="min-w-0">
            {isDemo && (
              <div className="mb-10 rounded-xl border border-brand-secondary/40 bg-brand-cta-text/35 p-4 text-sm leading-relaxed text-brand-primary sm:p-5">
                <strong>DEMO ONLY:</strong> Confirm actual capabilities, scope and professional requirements before publication.
              </div>
            )}

            <FadeIn className="mb-12 grid gap-6 border-b border-brand-secondary/25 pb-10 sm:grid-cols-[5rem_1fr]">
              <div className={`flex h-16 w-16 items-center justify-center rounded-full ${isTechnology ? "bg-brand-footer text-brand-footer-link" : "border border-brand-secondary/35 bg-white text-brand-primary"}`}>
                <ServiceIcon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="kicker text-brand-primary">{isTechnology ? "Technology capability" : "Service capability"}</p>
                <h2 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
                  Outcomes shaped around clearer records, controls and review.
                </h2>
              </div>
            </FadeIn>

            <div className="space-y-14">
              {service.sections.map((section, index) => (
                <FadeIn key={section.title}>
                  <section aria-labelledby={`service-section-${index}`} className="grid gap-5 sm:grid-cols-[4.25rem_1fr]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-secondary/35 bg-brand-background text-xs font-bold text-brand-primary">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className={isTechnology ? "rounded-[1.25rem] border border-brand-secondary/25 bg-brand-footer p-5 text-brand-footer-text sm:p-7" : ""}>
                      <h2 id={`service-section-${index}`} className={`text-2xl font-bold tracking-tight ${isTechnology ? "text-brand-footer-text" : "text-brand-text"}`}>
                        {section.title}
                      </h2>
                      <p className={`mt-3 max-w-3xl leading-7 ${isTechnology ? "text-brand-footer-text/80" : "text-brand-secondary-text"}`}>{section.description}</p>
                      <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-brand-secondary/25 bg-brand-secondary/20 sm:grid-cols-2">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className={`flex gap-3 p-4 text-sm leading-6 ${isTechnology ? "bg-brand-footer text-brand-footer-text" : "bg-white text-brand-text"}`}>
                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isTechnology ? "text-brand-footer-link" : "text-brand-secondary"}`} aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </FadeIn>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-[1.25rem] border border-brand-secondary/35 bg-brand-footer p-6 text-brand-footer-text lg:sticky lg:top-24">
            <p className="text-[10px] font-bold tracking-[0.16em] text-brand-footer-link uppercase">
              {isDemo ? "Illustrative scope" : "Service overview"}
            </p>
            <h2 className="mt-3 text-lg font-bold">{isDemo ? "What this demo covers" : "Service highlights"}</h2>
            <p className="mt-3 text-sm leading-6 text-brand-footer-text/80">{service.shortDescription}</p>
            <ul className="mt-5 space-y-3">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-sm text-brand-footer-text/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-footer-link" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="button-premium mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-header-cta px-4 py-3 text-sm font-bold text-brand-cta-text hover:bg-brand-hover"
            >
              {isDemo ? "Try the enquiry form demo" : "Discuss this service"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {isDemo && (
              <p className="mt-3 text-xs leading-5 text-brand-footer-link">
                The form does not send or store submissions.
              </p>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
