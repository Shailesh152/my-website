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
      <article className="section-shell section-y-sm">
        <div className="max-w-3xl">
        {isDemo && (
          <div className="demo-note p-5 text-sm font-semibold leading-relaxed">
            DEMO ONLY — this draft is not legal advice, an approved policy, or suitable for production use.
          </div>
        )}
        <div className="premium-card mt-8 space-y-8 p-6 sm:p-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="heading-3">{section.title}</h2>
              <p className="mt-2 leading-7 text-brand-secondary-text">{section.body}</p>
            </section>
          ))}
        </div>
        </div>
      </article>
    </>
  );
}
