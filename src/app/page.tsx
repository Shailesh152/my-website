import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, ChartNoAxesCombined, Check, Code2, FileCheck2, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteContent } from "@/content/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FadeIn } from "@/components/MotionPrimitives";
import { HeroVisual } from "@/components/HeroVisual";

const serviceIcons: Record<string, LucideIcon> = {
  "accounting-bookkeeping": Calculator,
  "gst-taxation": FileCheck2,
  "mis-reporting": ChartNoAxesCombined,
  "finance-automation": Workflow,
  "business-technology": Code2,
};
const problemServiceSlugs: Record<string, string> = {
  "Delayed month-end clarity": "accounting-bookkeeping",
  "Unclear outstanding payments": "accounting-bookkeeping",
  "Repetitive finance administration": "finance-automation",
};
const isDemo = siteContent.mode === "demo";

export const metadata: Metadata = {
  title: "Home",
  description: isDemo
    ? "DEMO: An India-focused concept for integrated accounting, taxation support, MIS and business technology solutions."
    : siteContent.brand.tagline,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="surface-hero relative overflow-hidden border-b border-brand-secondary/20">
        <div className="hero-ambient -right-32 top-16 hidden lg:block" />
        <div className="premium-container grid items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <FadeIn className="relative lg:col-span-7 lg:pr-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-secondary/35 bg-white px-3 py-1.5 text-[11px] font-bold tracking-[0.16em] text-brand-primary uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-secondary" />
              {siteContent.brand.slogan}
            </p>
            <h1 className="mt-6 max-w-xl text-[2.55rem] font-bold leading-[1.05] tracking-tight text-brand-text sm:text-5xl lg:text-[3.75rem]">
              {siteContent.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-brand-secondary-text sm:text-lg">
              {siteContent.hero.subheadline}
            </p>
            <p className="mt-4 text-sm font-bold text-brand-primary">
              {isDemo ? "India-focused demo website" : "India-focused business solutions"}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={siteContent.brand.primaryCta.href}
                className="button-premium inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-bold text-brand-cta-text shadow-[0_14px_34px_rgba(112,43,67,0.18)] hover:bg-brand-hover"
              >
                {siteContent.brand.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={siteContent.brand.secondaryCta.href}
                className="button-premium inline-flex min-h-12 items-center justify-center rounded-xl border border-brand-secondary/45 bg-white px-6 py-3.5 text-sm font-bold text-brand-primary hover:border-brand-primary hover:bg-brand-background"
              >
                {siteContent.brand.secondaryCta.label}
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="lg:col-span-5">
            <HeroVisual />
            <Link
              href="/mis-workspace"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-primary transition-colors hover:text-brand-hover"
            >
              Explore the MIS Workspace demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 py-20 sm:py-24">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-6 lg:grid-cols-[1fr_0.58fr] lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-brand-primary uppercase">
                {isDemo ? "DEMO SERVICES" : "OUR SERVICES"}
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
                Connected finance and technology support
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-brand-secondary-text">
              {isDemo
                ? "Sample categories for the India website. Confirm delivery scope and professional responsibilities before publication."
                : "Integrated accounting, taxation support, reporting and technology services for business operations."}
            </p>
          </FadeIn>

          <div className="mt-12 divide-y divide-brand-secondary/25 border-y border-brand-secondary/25">
            {siteContent.services.map((service, index) => {
              const Icon = serviceIcons[service.slug] ?? Workflow;
              return (
                <FadeIn key={service.slug} delay={index * 0.04} className="group grid gap-4 py-6 transition-colors hover:bg-brand-background/55 sm:grid-cols-[2.5rem_3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:px-4">
                    <span className="text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, "0")}</span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-secondary/30 bg-white text-brand-secondary transition-colors group-hover:border-brand-primary/30 group-hover:text-brand-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-brand-text">{service.title}</h3>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-secondary-text">{service.shortDescription}</p>
                    </div>
                    <Link
                      href={service.href}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-primary transition-colors hover:text-brand-hover sm:justify-self-end"
                    >
                      {isDemo ? "Explore demo page" : "Explore service"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-brand-secondary/20 bg-white py-20 sm:py-24">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-brand-primary uppercase">BUSINESS PROBLEMS</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
                Where organized processes create clarity
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-brand-secondary-text">
                Illustrative operational scenarios and the process improvements they may require.
              </p>
            </div>
            <div className="divide-y divide-brand-secondary/25 border-y border-brand-secondary/25">
              {siteContent.problems.map((problem, index) => {
                const relatedService = siteContent.services.find((service) => service.slug === problemServiceSlugs[problem.title]);
                return (
                  <article key={problem.title} className="group grid gap-4 py-6 sm:grid-cols-[3.5rem_1fr_1fr] sm:items-start">
                    <span className="text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-bold text-brand-text">{problem.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-brand-secondary-text">{problem.detail}</p>
                    </div>
                    <div className="border-l border-brand-secondary/25 pl-5">
                      <p className="text-sm leading-6 text-brand-primary">
                        <span className="mb-1 block text-[10px] font-bold tracking-wider uppercase">Possible improvement</span>
                        {problem.response}
                      </p>
                      {relatedService && (
                        <Link href={relatedService.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs font-bold text-brand-primary transition-colors hover:text-brand-hover">
                          Related: {relatedService.navLabel}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="premium-container grid gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold tracking-[0.18em] text-brand-primary uppercase">{isDemo ? "SAMPLE AUDIENCES" : "WHO WE SERVE"}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">Built around business needs</h2>
            <p className="mt-4 max-w-md leading-7 text-brand-secondary-text">
              Potential customer segments for discussion—not confirmed client relationships.
            </p>
          </FadeIn>
          <FadeIn delay={0.06} className="grid divide-y divide-brand-secondary/25 border-y border-brand-secondary/25 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {siteContent.audiences.map((audience) => (
              <div key={audience} className="group flex min-h-16 items-center gap-3 px-5 py-4 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-background/70 sm:border-b sm:border-brand-secondary/25">
                <Check className="h-4 w-4 shrink-0 text-brand-secondary transition-colors group-hover:text-brand-primary" aria-hidden="true" />
                {audience}
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-brand-secondary/20 bg-brand-footer py-20 text-brand-footer-text sm:py-24">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold tracking-[0.18em] text-brand-footer-link uppercase">{isDemo ? "HOW WE WORK · DEMO" : "HOW WE WORK"}</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">A clear path from discovery to review</h2>
          </FadeIn>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-brand-footer-link/25 bg-brand-footer-link/20 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.process.map((step) => (
              <li key={step.step} className="bg-brand-footer p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-footer-link/50 text-xs font-bold text-brand-footer-link">
                  {step.step}
                </span>
                <h3 className="mt-5 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-footer-text/80">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {isDemo && (
        <section className="py-20 sm:py-24">
          <div className="premium-container px-4 sm:px-6 lg:px-8">
            <FadeIn className="rounded-[1.75rem] border border-brand-secondary/35 bg-brand-cta-text/35 p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-primary uppercase">Fictional testimonials · Demo content</p>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-secondary-text">
                These examples are fictional placeholders for layout testing, not client reviews or reported results.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {siteContent.demoTestimonials.map((testimonial) => (
                  <blockquote key={testimonial.role} className="premium-card rounded-2xl p-6">
                    <p className="text-sm leading-7 text-brand-text">“{testimonial.quote}”</p>
                    <footer className="mt-4 text-xs font-bold text-brand-primary">{testimonial.role} · fictional demo</footer>
                  </blockquote>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      <section className="pb-20 sm:pb-24">
        <div className="premium-container grid gap-10 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
          <FadeIn>
            <p className="text-xs font-bold tracking-[0.18em] text-brand-primary uppercase">{isDemo ? "DEMO FAQ" : "FAQ"}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-text">
              {isDemo ? "Questions about this sample website" : "Frequently asked questions"}
            </h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <FaqAccordion items={siteContent.faq} />
          </FadeIn>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="premium-container px-4 sm:px-6 lg:px-8">
          <FadeIn className="relative overflow-hidden rounded-[1.75rem] border border-brand-secondary/30 bg-white px-6 py-12 text-center shadow-[0_24px_70px_rgba(74,38,53,0.09)] sm:px-12">
            <div className="absolute -left-20 bottom-[-7rem] h-56 w-56 rounded-full bg-brand-secondary/10 blur-2xl" />
            <h2 className="relative text-3xl font-bold tracking-tight text-brand-text">
              {isDemo ? "Explore the enquiry experience" : "Discuss your requirements"}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl leading-7 text-brand-secondary-text">
              {isDemo
                ? "The form validates sample input but does not send or store submissions."
                : "Share a short description of your requirements and the team will follow up."}
            </p>
            <Link
              href="/contact"
              className="button-premium relative mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-bold text-brand-cta-text hover:bg-brand-hover"
            >
              {isDemo ? "Open contact form demo" : "Contact us"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
