import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Workflow,
  Code2,
  Compass,
  Check,
  MessageSquare,
} from "lucide-react";
import { siteContent } from "@/content/site";
import { HeroVisual } from "@/components/HeroVisual";
import { FadeIn } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";

const serviceIcons: Record<string, React.ReactNode> = {
  "outsourced-accounting": <Calculator className="h-5 w-5" />,
  "process-automation": <Workflow className="h-5 w-5" />,
  "web-app-development": <Code2 className="h-5 w-5" />,
  consultancy: <Compass className="h-5 w-5" />,
};

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
    siteContent.brand.whatsappMessage
  )}`;

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-subtle-grid dark:border-slate-800/80">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-6">
            <p className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-xs dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300">
              {siteContent.hero.eyebrow}
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl lg:leading-[1.12] dark:text-white">
              {siteContent.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {siteContent.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={siteContent.brand.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-navy-950 dark:hover:bg-emerald-400"
              >
                {siteContent.brand.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={siteContent.brand.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:bg-navy-800"
              >
                {siteContent.brand.secondaryCta.label}
              </Link>
            </div>

            <p className="mt-6 text-xs font-medium text-slate-500 dark:text-slate-400">
              {siteContent.hero.audienceNote}
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-6">
            <HeroVisual />
          </FadeIn>
        </div>
      </section>

      {/* 2. Services Overview */}
      <section id="services" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {siteContent.servicesOverview.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">
              {siteContent.servicesOverview.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {siteContent.servicesOverview.subtitle}
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {siteContent.servicesOverview.items.map((service, idx) => (
              <FadeIn key={service.slug} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-navy-900 dark:hover:border-emerald-500/40">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900/5 text-navy-900 dark:bg-emerald-500/10 dark:text-emerald-400">
                      {serviceIcons[service.slug]}
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-navy-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {service.tools && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      View deliverables &amp; process
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Problems We Solve */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {siteContent.problemsWeSolve.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">
              {siteContent.problemsWeSolve.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {siteContent.problemsWeSolve.subtitle}
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {siteContent.problemsWeSolve.items.map((item, idx) => (
              <FadeIn key={item.problem} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900">
                  <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    Challenge
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-navy-900 dark:text-white">
                    {item.problem}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {item.impact}
                  </p>
                  <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-50/60 p-4 dark:bg-emerald-500/5">
                    <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                      How we fix it
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How We Work */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {siteContent.howWeWork.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">
              {siteContent.howWeWork.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {siteContent.howWeWork.subtitle}
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.howWeWork.steps.map((step, idx) => (
              <FadeIn key={step.step} delay={idx * 0.05}>
                <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-white dark:bg-emerald-500 dark:text-navy-950">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {siteContent.whyChooseUs.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">
              {siteContent.whyChooseUs.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {siteContent.whyChooseUs.subtitle}
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {siteContent.whyChooseUs.items.map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900">
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {siteContent.faq.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">
              {siteContent.faq.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {siteContent.faq.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="mt-10">
            <FaqAccordion items={siteContent.faq.items} />
          </FadeIn>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-3xl bg-navy-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16 dark:border dark:border-slate-800 dark:bg-navy-900">
              <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
                {siteContent.finalCta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
                {siteContent.finalCta.subtitle}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href={siteContent.brand.primaryCta.href}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-emerald-400 sm:w-auto"
                >
                  {siteContent.finalCta.primaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  {siteContent.finalCta.secondaryLabel}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
