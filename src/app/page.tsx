import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, Globe, MonitorCog } from "lucide-react";
import { siteContent } from "@/content/site";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaPanel } from "@/components/CtaPanel";
import { FadeIn, Stagger, StaggerItem } from "@/components/MotionPrimitives";
import { HeroVisual } from "@/components/HeroVisual";
import { KpiRow, TrendPanel, WorkspaceTitle } from "@/components/WorkspacePanels";
import { serviceIcons } from "@/lib/service-icons";

/** The four services featured as cards, in order. */
const featuredServices = [
  { slug: "accounting-bookkeeping", title: "Accounting & Bookkeeping" },
  { slug: "mis-reporting", title: "MIS Reporting" },
  { slug: "gst-taxation", title: "GST & Taxation" },
  { slug: "finance-automation", title: "Finance Automation" },
];
const benefits = [
  {
    icon: BadgeCheck,
    title: "Trusted Expertise",
    description: "Agreed scope, documented records and clear review points, with regulated work left to authorized professionals.",
  },
  {
    icon: MonitorCog,
    title: "Modern Technology",
    description: "Dashboards, spreadsheets and workflows shaped around a defined business process.",
  },
  {
    icon: Globe,
    title: "Global Support",
    description: "Designed for online collaboration. The countries and time zones served are still to be confirmed.",
  },
];
const problemServiceSlugs: Record<string, string> = {
  "Delayed month-end clarity": "accounting-bookkeeping",
  "Unclear outstanding payments": "accounting-bookkeeping",
  "Repetitive finance administration": "finance-automation",
};
/** One line per sentence; the first is emphasized. */
const headlineLines = siteContent.hero.headline.split(/(?<=\.)\s+/);
const enterOrder = (i: number) => ({ "--i": i }) as React.CSSProperties;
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
      <section className="surface-hero relative overflow-hidden border-b border-brand-border">
        <div className="ambient" aria-hidden="true" />
        <div className="section-shell relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="kicker enter">{siteContent.brand.slogan}</p>
            <h1 className="enter mt-4 text-[2.125rem] font-extrabold leading-[1.15] tracking-tight text-brand-text sm:text-5xl sm:leading-[1.1] lg:text-[3.35rem]" style={enterOrder(1)}>
              {headlineLines.map((line, index) => (
                <span key={line} className={`block ${index === 0 ? "text-brand-primary" : ""}`}>{line}{" "}</span>
              ))}
            </h1>
            <p className="lead enter mt-6 max-w-xl" style={enterOrder(2)}>
              {siteContent.hero.subheadline}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="enter flex" style={enterOrder(3)}>
                <Link href={siteContent.brand.primaryCta.href} className="btn btn-lg btn-primary flex-1">
                  {siteContent.brand.primaryCta.label}
                  <ArrowRight className="arrow" aria-hidden="true" />
                </Link>
              </div>
              <div className="enter flex" style={enterOrder(4)}>
                <Link href={siteContent.brand.secondaryCta.href} className="btn btn-lg btn-secondary flex-1">
                  {siteContent.brand.secondaryCta.label}
                </Link>
              </div>
            </div>
            <p className="enter mt-6 text-sm font-semibold text-brand-text" style={enterOrder(5)}>
              {isDemo ? "India-focused demo website" : "India-focused business solutions"}
            </p>
          </div>
          <div className="enter min-w-0" style={enterOrder(3)}>
            <HeroVisual />
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-16 bg-white section-y">
        <div className="section-shell">
          <FadeIn className="grid gap-6 lg:grid-cols-[1fr_0.58fr] lg:items-end">
            <div>
              <p className="kicker">
                {isDemo ? "DEMO SERVICES" : "OUR SERVICES"}
              </p>
              <h2 className="mt-3 max-w-2xl heading-2">
                Connected finance and technology support
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-brand-secondary-text">
              {isDemo
                ? "Sample categories for the India website. Confirm delivery scope and professional responsibilities before publication."
                : "Integrated accounting, taxation support, reporting and technology services for business operations."}
            </p>
          </FadeIn>

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map(({ slug, title }) => {
              const service = siteContent.services.find((item) => item.slug === slug);
              const Icon = serviceIcons[slug];
              if (!service) return null;
              return (
                <StaggerItem key={slug} className="row-span-4 grid grid-rows-subgrid gap-y-0">
                  <article className="premium-card premium-card-hover row-span-4 grid grid-rows-subgrid gap-y-0 p-6">
                    <span className="icon-tile"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <h3 className="mt-6 font-bold tracking-tight text-brand-text">{title}</h3>
                    <p className="mb-4 mt-2 text-sm leading-6 text-brand-secondary-text">{service.shortDescription}</p>
                    <Link href={service.href} className="text-link self-end justify-self-start" aria-label={`${isDemo ? "Explore demo page" : "Explore service"}: ${title}`}>
                      {isDemo ? "Explore demo page" : "Explore service"}
                      <ArrowRight className="arrow" aria-hidden="true" />
                    </Link>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
          <p className="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-brand-secondary-text">
            Need a dashboard, internal tool or workflow app?
            <Link href="/services/business-technology" className="text-link">
              Business Technology Solutions
              <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-brand-tint-violet section-y">
        <div className="section-shell">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="kicker">MIS Workspace</p>
            <h2 className="mt-3 heading-2">
              See your numbers in one clear view
            </h2>
            <p className="mt-4 text-balance leading-7 text-brand-secondary-text">
              A sample management reporting workspace, from monthly figures to close status. All data shown is synthetic.
            </p>
            <Link href="/mis-workspace" className="btn btn-lg btn-primary mt-7">
              Explore MIS Demo
              <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </FadeIn>
          <FadeIn delay={0.08} className="mt-12 sm:mt-14">
            <div className="premium-card mx-auto max-w-5xl overflow-hidden shadow-raised">
              <div className="px-4 py-5 sm:px-8"><WorkspaceTitle /></div>
              <div className="grid gap-3 border-t border-brand-border bg-brand-background p-4 sm:gap-5 sm:p-8">
                <KpiRow />
                <TrendPanel />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white section-y">
        <div className="section-shell">
          <FadeIn>
            <p className="kicker">{isDemo ? "WHY SHANIQ · DEMO" : "WHY SHANIQ"}</p>
            <h2 className="mt-3 heading-2">Finance and technology, working together</h2>
          </FadeIn>
          <Stagger className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {benefits.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <Icon className="h-7 w-7 text-brand-primary" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold text-brand-text">{title}</h3>
                <p className="mt-2 leading-7 text-brand-secondary-text">{description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-brand-border section-y">
        <div className="section-shell">
          <FadeIn className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <p className="kicker">BUSINESS PROBLEMS</p>
              <h2 className="mt-3 heading-2">
                Where organized processes create clarity
              </h2>
              <p className="mt-4 max-w-md leading-7 text-brand-secondary-text">
                Illustrative operational scenarios and the process improvements they may require.
              </p>
            </div>
            <div className="grid gap-4">
              {siteContent.problems.map((problem) => {
                const relatedService = siteContent.services.find((service) => service.slug === problemServiceSlugs[problem.title]);
                return (
                  <article key={problem.title} className="grid gap-5 rounded-[1.25rem] border border-brand-border bg-white p-5 sm:grid-cols-2 sm:p-6">
                    <div>
                      <h3 className="font-bold text-brand-text">{problem.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-brand-secondary-text">{problem.detail}</p>
                    </div>
                    <div className="sm:border-l sm:border-brand-border sm:pl-5">
                      <p className="text-sm leading-6 text-brand-text">
                        <span className="mb-1 block font-bold">Possible improvement</span>
                        {problem.response}
                      </p>
                      {relatedService && (
                        <Link href={relatedService.href} className="text-link mt-1">
                          Related: {relatedService.navLabel}
                          <ArrowRight className="arrow" aria-hidden="true" />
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

      <section className="section-y pt-0!">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <FadeIn>
            <p className="kicker">{isDemo ? "SAMPLE AUDIENCES" : "WHO WE SERVE"}</p>
            <h2 className="mt-3 heading-2">Built around business needs</h2>
            <p className="mt-4 max-w-md leading-7 text-brand-secondary-text">
              Potential customer segments for discussion—not confirmed client relationships.
            </p>
          </FadeIn>
          <FadeIn delay={0.06} className="grid content-start gap-3 sm:grid-cols-2">
            {siteContent.audiences.map((audience) => (
              <div key={audience} className="flex min-h-16 items-center gap-3 rounded-2xl border border-brand-border bg-white px-5 py-4 text-sm font-semibold text-brand-text">
                <Check className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                {audience}
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-brand-border bg-white section-y">
        <div className="section-shell">
          <FadeIn>
            <p className="kicker">{isDemo ? "HOW WE WORK · DEMO" : "HOW WE WORK"}</p>
            <h2 className="mt-3 max-w-2xl heading-2">A clear path from discovery to review</h2>
          </FadeIn>
          <Stagger as="ol" className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.process.map((step) => (
              <StaggerItem as="li" key={step.step} className="border-t-2 border-brand-primary pt-5">
                <span className="text-sm font-bold tabular-nums text-brand-primary">{step.step}</span>
                <h3 className="mt-2 text-lg font-bold text-brand-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-secondary-text">{step.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {isDemo && (
        <section className="section-y">
          <div className="section-shell">
            <FadeIn>
              <p className="kicker">Fictional testimonials · Demo content</p>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-secondary-text">
                These examples are fictional placeholders for layout testing, not client reviews or reported results.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {siteContent.demoTestimonials.map((testimonial) => (
                  <blockquote key={testimonial.role} className="premium-card p-6">
                    <p className="leading-7 text-brand-text">“{testimonial.quote}”</p>
                    <footer className="mt-4 text-xs font-bold text-brand-secondary-text">{testimonial.role} · fictional demo</footer>
                  </blockquote>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      <section className="section-y pt-0!">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <FadeIn>
            <p className="kicker">{isDemo ? "DEMO FAQ" : "FAQ"}</p>
            <h2 className="mt-3 heading-2">
              {isDemo ? "Questions about this sample website" : "Frequently asked questions"}
            </h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <FaqAccordion items={siteContent.faq} />
          </FadeIn>
        </div>
      </section>

      <CtaPanel
        title={isDemo ? "Explore the enquiry experience" : "Discuss your requirements"}
        description={isDemo
          ? "The form validates sample input but does not send or store submissions."
          : "Share a short description of your requirements and the team will follow up."}
        label="Contact Us"
      />
    </>
  );
}
