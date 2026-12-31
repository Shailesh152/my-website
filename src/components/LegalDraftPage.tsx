import { PageHero } from "@/components/PageHero";
import { siteContent } from "@/content/site";

interface LegalDraftPageProps {
  title: string;
  notice: string;
  sections: { title: string; body: string }[];
}

export function LegalDraftPage({ title, notice, sections }: LegalDraftPageProps) {
  const isDemo = siteContent.mode === "demo";
  return (
    <>
      <PageHero
        eyebrow={isDemo ? "DEMO DRAFT · NOT LEGALLY APPROVED" : "LEGAL INFORMATION"}
        title={title}
        description={notice}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {isDemo && (
          <div className="rounded-xl border border-brand-secondary/40 bg-brand-cta-text/35 p-5 text-sm font-semibold leading-relaxed text-brand-primary">
            DEMO ONLY — this draft is not legal advice, an approved policy, or suitable for production use.
          </div>
        )}
        <div className="mt-8 space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-brand-text">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-brand-secondary-text">{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
