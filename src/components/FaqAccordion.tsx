"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/site";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-brand-secondary/40 rounded-2xl border border-brand-secondary/40 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="px-6 py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
              id={`faq-question-${idx}`}
              className="flex min-h-11 w-full items-center justify-between gap-4 text-left text-base font-semibold text-brand-primary transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-secondary transition-all duration-200 ${
                  isOpen ? "rotate-180 text-brand-primary" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p
                id={`faq-answer-${idx}`}
                role="region"
                aria-labelledby={`faq-question-${idx}`}
                className="mt-3 text-sm leading-relaxed text-brand-secondary-text"
              >
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
