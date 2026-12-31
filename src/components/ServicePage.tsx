import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ChartNoAxesCombined,
  Check,
  Code2,
  FileCheck2,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ServicePageContent } from "@/content/site";
import { siteContent } from "@/content/site";
import { FadeIn } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";

const serviceIcons: Record<string, LucideIcon> = {
  "accounting-bookkeeping": Calculator,
  "gst-taxation": FileCheck2,
  "mis-reporting": ChartNoAxesCombined,
  "finance-automation": Workflow,
  "business-technology": Code2,
};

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
    <aside
      className={`relative overflow-hidden rounded-[1.5rem] border p-5 sm:p-6 ${
        isTechnology
          ? "border-brand-footer bg-brand-footer text-brand-footer-text"
          : isMis
            ? "border-brand-secondary/30 bg-brand-background"
            : isTax
              ? "border-brand-secondary/30 bg-brand-cta-text/45"
              : "border-brand-secondary/30 bg-white"
      }`}
      aria-label={serviceVisualLabels[service.slug]}
    >
      {isMis && (
        <>
          <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(112,43,67,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(112,43,67,0.07)_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-secondary/15 blur-2xl" />
        </>
      )}
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isTechnology ? "text-brand-footer-link" : "text-brand-secondary"}`}>
            {isDemo ? "Illustrative view · Demo" : "Service approach"}
          </p>
          <span className={`h-2 w-2 rounded-full ${isTechnology ? "bg-brand-footer-link" : "bg-brand-secondary"}`} aria-hidden="true" />
        </div>
        <h2 className={`mt-4 text-xl font-bold tracking-tight ${isTechnology ? "text-brand-footer-text" : "text-brand-text"}`}>
          {serviceVisualLabels[service.slug]}
        </h2>
        {isMis ? (
          <div className="mt-5 rounded-xl border border-brand-secondary/25 bg-white/85 p-4">
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-[9px] font-bold tracking-wider text-brand-secondary-text">REPORTING VIEW</p>
                <p className="mt-1 text-xs font-bold text-brand-primary">Synthetic data · not live</p>
              </div>
              <ChartNoAxesCombined className="h-5 w-5 text-brand-secondary" aria-hidden="true" />
            </div>
            <div className="mt-5 flex h-20 items-end gap-2" role="img" aria-label="Illustrative chart with no real business data">
              {[38, 56, 45, 70, 62, 84, 68].map((height, index) => (
                <div key={index} className="group flex h-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-sm bg-brand-secondary/55 transition-colors duration-300 group-hover:bg-brand-primary"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[9px] font-medium text-brand-secondary-text">
              <span>Period A</span><span>Period B</span><span>Illustrative periods</span>
            </div>
          </div>
        ) : (
          <ol className={`mt-5 ${isTechnology ? "divide-y divide-brand-footer-link/20" : "divide-y divide-brand-secondary/20"}`}>
            {stages.map((stage, index) => (
              <li key={stage} className="flex items-start gap-3 py-3">
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                  isTechnology
                    ? "border border-brand-footer-link/50 text-brand-footer-link"
                    : isTax
                      ? "bg-white text-brand-primary"
                      : "bg-brand-background text-brand-primary"
                }`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`text-sm leading-5 ${isTechnology ? "text-brand-footer-text/90" : "text-brand-text"}`}>{stage}</span>
              </li>
            ))}
          </ol>
        )}
        {isTax && (
          <p className="mt-4 border-t border-brand-secondary/25 pt-4 text-xs leading-5 text-brand-primary">
            Filing, certification and sign-off depend on confirmed qualifications and authorized professionals.
          </p>
        )}
      </div>
    </aside>
  );
}

export function ServicePage({ service }: { service: ServicePageContent }) {
  const isDemo = siteContent.mode === "demo";
  const ServiceIcon = serviceIcons[service.slug] ?? Calculator;
  const isTechnology = service.slug === "finance-automation" || service.slug === "business-technology";

  return (
    <>
      <section className={`relative overflow-hidden border-b border-brand-secondary/25 ${
        isTechnology ? "bg-brand-footer text-brand-footer-text" : "surface-warm text-brand-text"
      }`}>
        {!isTechnology && <div className="hero-ambient -right-32 -top-24 hidden lg:block" />}
        <div className="section-shell relative py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className={`mb-9 text-sm ${isTechnology ? "text-brand-footer-link" : "text-brand-secondary-text"}`}>
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className={`transition-colors ${isTechnology ? "hover:text-brand-footer-text" : "hover:text-brand-primary"}`}>Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/#services" className={`transition-colors ${isTechnology ? "hover:text-brand-footer-text" : "hover:text-brand-primary"}`}>Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className={isTechnology ? "text-brand-footer-text" : "text-brand-primary"}>{service.navLabel}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <FadeIn className="min-w-0">
              <div className="flex items-center gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  isTechnology ? "border border-brand-footer-link/35 bg-white/5 text-brand-footer-link" : "border border-brand-secondary/35 bg-white text-brand-secondary"
                }`}>
                  <ServiceIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className={`kicker ${isTechnology ? "text-brand-footer-link" : "text-brand-primary"}`}>
                  {isDemo ? `Demo service · ${service.navLabel}` : service.navLabel}
                </p>
              </div>
              <h1 className={`mt-6 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl ${
                isTechnology ? "text-brand-footer-text" : "text-brand-text"
              }`}>
                {service.title}
              </h1>
              <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
                isTechnology ? "text-brand-footer-text/80" : "text-brand-secondary-text"
              }`}>
                {service.intro}
              </p>
              <p className={`mt-5 max-w-xl border-l-2 pl-4 text-sm font-semibold leading-6 ${
                isTechnology ? "border-brand-footer-link text-brand-footer-link" : "border-brand-secondary text-brand-primary"
              }`}>
                {serviceOutcomes[service.slug]}
              </p>
              {isDemo && (
                <p className={`mt-5 inline-flex rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wide ${
                  isTechnology ? "bg-white/10 text-brand-footer-link" : "bg-brand-cta-text/70 text-brand-primary"
                }`}>
                  DEMO ONLY · Scope and service availability require confirmation
                </p>
              )}
            </FadeIn>
            <FadeIn delay={0.08}>
              <ServiceHeroVisual service={service} />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
          <div className="min-w-0">
            {isDemo && (
              <div className="mb-10 rounded-xl border border-brand-secondary/40 bg-brand-cta-text/35 p-4 text-sm leading-relaxed text-brand-primary sm:p-5">
                <strong>DEMO ONLY:</strong> Service descriptions are illustrative. Confirm actual capabilities, scope and professional requirements before publication.
              </div>
            )}

            <div className="mb-7 grid gap-4 border-b border-brand-secondary/25 pb-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="kicker text-brand-primary">Scope &amp; deliverables</p>
                <h2 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
                  Illustrative areas of support
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-6 text-brand-secondary-text">
                Confirm exact deliverables, source information and responsibilities before engagement.
              </p>
            </div>

            <div className="space-y-10">
              {service.sections.map((section, index) => (
                <FadeIn key={section.title} delay={index * 0.03}>
                  <section
                    aria-labelledby={`service-section-${index}`}
                    className={`grid gap-5 sm:grid-cols-[3.5rem_1fr] ${
                      service.slug === "gst-taxation" && section.title === "Professional boundaries"
                        ? "rounded-2xl border border-brand-secondary/35 bg-brand-cta-text/35 p-5 sm:p-7"
                        : service.slug === "business-technology"
                          ? "border-l-2 border-brand-secondary/35 pl-5 sm:pl-7"
                          : "border-b border-brand-secondary/20 pb-9"
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-secondary/35 bg-brand-background text-[10px] font-bold text-brand-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2 id={`service-section-${index}`} className="text-xl font-bold tracking-tight text-brand-text sm:text-2xl">
                        {section.title}
                      </h2>
                      <p className="mt-3 max-w-3xl leading-7 text-brand-secondary-text">{section.description}</p>
                      <ul className={`mt-5 grid gap-x-6 ${
                        service.slug === "finance-automation" ? "gap-y-0 sm:grid-cols-1" : "gap-y-0 sm:grid-cols-2"
                      }`}>
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 border-t border-brand-secondary/15 py-3 text-sm leading-6 text-brand-text">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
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
              <p className="kicker text-brand-primary">Service questions</p>
              <h2 id="service-faq-title" className="mb-5 mt-3 text-2xl font-bold text-brand-text">Important scope notes</h2>
              <FaqAccordion items={siteContent.faq.slice(0, 2)} />
            </section>
          </div>

          <aside className="h-fit rounded-[1.25rem] border border-brand-secondary/35 bg-brand-footer p-6 text-brand-footer-text lg:sticky lg:top-24">
            <p className="text-[10px] font-bold tracking-[0.16em] text-brand-footer-link uppercase">
              {isDemo ? "Illustrative scope" : "Service overview"}
            </p>
            <h2 className="mt-3 text-lg font-bold">Included areas</h2>
            <p className="mt-3 text-sm leading-6 text-brand-footer-text/80">{service.shortDescription}</p>
            <ul className="mt-5 divide-y divide-brand-footer-link/20">
              {service.highlights.map((highlight, index) => (
                <li key={highlight} className="flex gap-3 py-3 text-sm leading-5 text-brand-footer-text/90">
                  <span className="text-[10px] font-bold text-brand-footer-link">{String(index + 1).padStart(2, "0")}</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="button-premium mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-header-cta px-4 py-3 text-sm font-bold text-brand-cta-text hover:bg-brand-hover"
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
