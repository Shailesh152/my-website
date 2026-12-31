import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-bold tracking-wider text-brand-primary uppercase">404 · PAGE NOT FOUND</p>
      <h1 className="mt-3 text-3xl font-bold text-brand-text">This page is not available.</h1>
      <p className="mt-3 text-brand-secondary-text">The link may be outdated. Return to the homepage or explore the available services.</p>
      <Link href="/" className="button-premium mt-6 inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 py-3 font-semibold text-brand-cta-text hover:bg-brand-hover">
        Back to home
      </Link>
    </section>
  );
}
