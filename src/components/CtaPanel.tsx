import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";

interface CtaPanelProps {
  kicker?: string;
  title: string;
  description?: string;
  label: string;
}

export function CtaPanel({ kicker, title, description, label }: CtaPanelProps) {
  return (
    <section className="section-shell section-y pt-0!">
      <FadeIn className="rounded-[1.25rem] bg-brand-primary px-6 py-10 text-white sm:px-12 sm:py-14">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            {kicker && (
              <p className="mb-3 text-xs font-bold tracking-[0.14em] uppercase">{kicker}</p>
            )}
            <h2 className="heading-2 text-white">{title}</h2>
            {description && <p className="mt-3 max-w-2xl leading-7">{description}</p>}
          </div>
          <Link href="/contact" className="btn btn-lg btn-light">
            {label}
            <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
