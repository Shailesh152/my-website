import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  tone?: "white" | "violet";
}

export function PageHero({ eyebrow, title, description, breadcrumbs, tone = "white" }: PageHeroProps) {
  return (
    <section className={`border-b border-brand-border ${tone === "violet" ? "bg-brand-tint-violet" : "bg-white"}`}>
      <div className="section-shell py-10 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-brand-secondary-text">
            {breadcrumbs.map((item, index) => (
              <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {item.href ? (
                  <Link href={item.href} className="-my-2 inline-block py-2 transition-colors underline-offset-4 hover:text-brand-primary hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-brand-text">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="kicker enter">
          {eyebrow}
        </p>
        <h1 style={{ "--i": 1 } as React.CSSProperties} className="heading-1 enter mt-4 max-w-4xl">
          {title}
        </h1>
        <p style={{ "--i": 2 } as React.CSSProperties} className="lead enter mt-5 max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
