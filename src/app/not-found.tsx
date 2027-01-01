import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="section-shell section-y flex min-h-[55vh] flex-col items-start justify-center">
      <p className="kicker">404 · PAGE NOT FOUND</p>
      <h1 className="heading-1 mt-4">This page is not available.</h1>
      <p className="lead mt-4 max-w-xl">The link may be outdated. Return to the homepage or explore the available services.</p>
      <Link href="/" className="btn btn-lg btn-primary mt-6">
        Back to home
      </Link>
    </section>
  );
}
