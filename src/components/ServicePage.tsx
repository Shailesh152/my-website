import Link from "next/link";
import { ArrowRight, Calculator, ChartNoAxesCombined, Check } from "lucide-react";
import type { ServicePageContent } from "@/content/site";
import { siteContent } from "@/content/site";
import { FadeIn } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { serviceIcons } from "@/lib/service-icons";

const serviceOutcomes: Record<string, string> = {
  "accounting-bookkeeping": "Organized transactions and reconciliations for a more reviewable close.",
  "gst-taxation": "Structured records and working papers for qualified professional review.",
  "mis-reporting": "Consistent reporting views based on agreed, documented source data.",
  "finance-automation": "Mapped repeatable steps with visible exceptions and human review.",
  "business-technology": "Reporting and workflow prototypes shaped around an agreed business need.",
};

const serviceVisualLabels: Record<string, string> = {
  "accounting-bookkeeping": "A clear month-end rhythm",
  "gst-taxation": "A review-ready information trail",
  "mis-reporting": "From source data to useful views",
  "finance-automation": "A workflow that stays visible",
  "business-technology": "Start with the business question",
};

function ServiceHeroVisual({ service }: { service: ServicePageContent }) {
  const isDemo = siteContent.mode === "demo";
  const isTax = service.slug === "gst-taxation";
  const isMis = service.slug === "mis-reporting";
  const isAutomation = service.slug === "finance-automation";
  const isTechnology = service.slug === "business-technology";
  const stages = isAutomation
    ? service.sections.map((section) => section.title)
    : isTechnology
      ? siteContent.process.map((step) => step.title)
      : service.highlights.slice(0, 3);

  return (
    <aside className="premium-card p-5 shadow-raised sm:p-7" aria-label={serviceVisualLabels[service.slug]}>
      <p className="text-xs font-medium text-brand-secondary-text">
        {isDemo ? "Illustrative view · Demo" : "Service approach"}
      </p>
      <h2 className="heading-3 mt-2">{serviceVisualLabels[service.slug]}</h2>
      {isMis ? (
        <div className="mt-5 rounded-xl bg-brand-background p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-brand-text">Reporting view</p>
              <p className="mt-0.5 text-xs text-brand-secondary-text">Synthetic data · not live</p>
            </div>
            <ChartNoAxesCombined className="h-5 w-5 text-brand-primary" aria-hidden="true" />
          </div>
          <div className="mt-5 flex h-28 items-end gap-2 border-b border-brand-border" role="img" aria-label="Illustrative chart with no real business data">
            {[38, 56, 45, 70, 62, 84, 68].map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t bg-brand-primary"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-brand-secondary-text">Illustrative periods</p>
        </div>
      ) : (
        <ol className="mt-4 divide-y divide-brand-border">
          {stages.map((stage, index) => (
            <li key={stage} className="flex items-center gap-3.5 py-3.5">
              <span className="number-chip">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-sm font-medium leading-5 text-brand-text">{stage}</span>
            </li>
          ))}
        </ol>
      )}
      {isTax && (
        <p className="mt-3 border-t border-brand-border pt-4 text-xs leading-5 text-brand-secondary-text">
          Filing, certification and sign-off depend on confirmed qualifications and authorized professionals.
        </p>
      )}
    </aside>
  );
}

export function ServicePage({ service }: { service: ServicePageContent }) {
  const isDemo = siteContent.mode === "demo";
  const ServiceIcon = serviceIcons[service.slug] ?? Calculator;

  return (
    <>
      <section className="border-b border-brand-border bg-white">
        <div className="section-shell py-10 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-secondary-text">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="-my-2 inline-block py-2 underline-offset-4 transition-colors hover:text-brand-primary hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/#services" className="-my-2 inline-block py-2 underline-offset-4 transition-colors hover:text-brand-primary hover:underline">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-brand-text">{service.navLabel}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="enter min-w-0">
              <div className="flex items-center gap-3.5">
                <span className="icon-tile"><ServiceIcon className="h-5 w-5" aria-hidden="true" /></span>
                <p className="kicker">{isDemo ? `Demo service · ${service.navLabel}` : service.navLabel}</p>
              </div>
              <h1 className="heading-1 mt-6 max-w-2xl">
                {service.title}
              </h1>
              <p className="lead mt-5 max-w-2xl">{service.intro}</p>
              <p className="mt-5 max-w-xl border-l-2 border-brand-violet pl-4 text-sm font-semibold leading-6 text-brand-text">
                {serviceOutcomes[service.slug]}
              </p>
              {isDemo && (
                <p className="demo-note mt-6 inline-block px-3.5 py-2 text-xs font-medium">
                  DEMO ONLY · Scope and service availability require confirmation
                </p>
              )}
            </div>
            <div className="enter" style={{ "--i": 2 } as React.CSSProperties}>
              <ServiceHeroVisual service={service} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell section-y-sm">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <div className="min-w-0">
            {isDemo && (
              <div className="demo-note mb-10 p-4 text-sm leading-relaxed sm:p-5">
                <strong>DEMO ONLY:</strong> Service descriptions are illustrative. Confirm actual capabilities, scope and professional requirements before publication.
              </div>
            )}

            <div className="mb-8">
              <div>
                <p className="kicker">Scope &amp; deliverables</p>
                <h2 className="heading-2 mt-3 max-w-2xl">
                  Illustrative areas of support
                </h2>
              </div>
              <p className="mt-3 max-w-2xl leading-7 text-brand-secondary-text">
                Confirm exact deliverables, source information and responsibilities before engagement.
              </p>
            </div>

            <div className="space-y-5">
              {service.sections.map((section, index) => (
                <FadeIn key={section.title} delay={index * 0.03}>
                  <section
                    aria-labelledby={`service-section-${index}`}
                    className={`grid gap-5 sm:grid-cols-[3rem_1fr] ${
                      service.slug === "gst-taxation" && section.title === "Professional boundaries"
                        ? "rounded-[1.25rem] bg-brand-tint-violet p-5 sm:p-7"
                        : "premium-card p-5 sm:p-7"
                    }`}
                  >
                    <span className={`number-chip ${service.slug === "gst-taxation" && section.title === "Professional boundaries" ? "bg-white" : ""}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2 id={`service-section-${index}`} className="heading-3">
                        {section.title}
                      </h2>
                      <p className="mt-3 max-w-3xl leading-7 text-brand-text/85">{section.description}</p>
                      <ul className={`mt-5 grid gap-x-6 ${
                        service.slug === "finance-automation" ? "gap-y-0 sm:grid-cols-1" : "gap-y-0 sm:grid-cols-2"
                      }`}>
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 border-t border-brand-text/8 py-3 text-sm leading-6 text-brand-text">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </FadeIn>
              ))}
            </div>

            <section className="mt-14" aria-labelledby="service-faq-title">
              <p className="kicker">Service questions</p>
              <h2 id="service-faq-title" className="heading-2 mb-6 mt-3">Important scope notes</h2>
              <FaqAccordion items={siteContent.faq.slice(0, 2)} />
            </section>
          </div>

          <aside className="h-fit bg-brand-tint-blue rounded-[1.25rem] p-6 text-brand-text lg:sticky lg:top-24">
            <p className="kicker">
              {isDemo ? "Illustrative scope" : "Service overview"}
            </p>
            <h2 className="mt-3 text-lg font-bold">Included areas</h2>
            <p className="mt-3 text-sm leading-6 text-brand-text">{service.shortDescription}</p>
            <ul className="mt-5 divide-y divide-brand-primary/15">
              {service.highlights.map((highlight, index) => (
                <li key={highlight} className="flex gap-3 py-3 text-sm leading-5 text-brand-text">
                  <span className="text-xs font-bold leading-5 tabular-nums text-brand-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="btn btn-primary mt-6 w-full"
            >
              {isDemo ? "Try the enquiry form demo" : "Discuss this service"}
              <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            {isDemo && (
              <p className="mt-3 text-xs leading-5 text-brand-text">
                The form does not send or store submissions.
              </p>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
