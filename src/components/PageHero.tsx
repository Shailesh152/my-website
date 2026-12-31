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
}

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-secondary/25 bg-subtle-grid">
      <div className="absolute right-[-8rem] top-[-10rem] h-80 w-80 rounded-full bg-brand-secondary/10 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-brand-secondary-text">
            {breadcrumbs.map((item, index) => (
              <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {item.href ? (
                  <Link href={item.href} className="transition-colors underline-offset-4 hover:text-brand-primary hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-brand-primary">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="text-xs font-bold tracking-[0.18em] text-brand-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-brand-text sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-secondary-text sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
