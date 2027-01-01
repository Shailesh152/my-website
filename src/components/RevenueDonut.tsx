"use client";

import { motion, useReducedMotion } from "framer-motion";
import { workspacePreview } from "@/content/workspace-preview";
import { DURATION, EASE_BRAND, REVEAL_VIEWPORT } from "@/lib/motion";

const [net, expenses] = workspacePreview.revenueSplit;
const GAP = 0.012;
const segments = [
  { ...net, start: 0, stroke: "stroke-brand-primary", dot: "bg-brand-primary" },
  { ...expenses, start: net.percent / 100, stroke: "stroke-brand-violet", dot: "bg-brand-violet" },
];

/** How the sample revenue splits. Every segment is labelled, so colour is never the only cue. */
export function RevenueDonut({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <div className={`flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6 ${className}`}>
      <motion.svg
        viewBox="0 0 100 100"
        className="h-28 w-28 shrink-0 self-center sm:h-32 sm:w-32"
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
      >
        {segments.map((segment) => (
          <g key={segment.label} transform={`rotate(${segment.start * 360 - 90} 50 50)`}>
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              strokeWidth="10"
              className={segment.stroke}
              variants={{
                hidden: { pathLength: 0 },
                visible: {
                  pathLength: segment.percent / 100 - GAP,
                  transition: { duration: reduced ? 0 : DURATION.chart, ease: EASE_BRAND },
                },
              }}
            />
          </g>
        ))}
        <text x="50" y="52" textAnchor="middle" className="fill-brand-text text-[19px] font-bold">{net.percent}%</text>
        <text x="50" y="65" textAnchor="middle" className="fill-brand-secondary-text text-[10px]">{net.short}</text>
      </motion.svg>
      <dl className="grid flex-1 gap-4">
        {segments.map((segment) => (
          <div key={segment.label}>
            <dt className="flex items-center gap-2 text-sm text-brand-secondary-text">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${segment.dot}`} />
              {segment.label}
            </dt>
            <dd className="mt-0.5 pl-[1.125rem] text-lg font-bold tabular-nums text-brand-text">{segment.percent}%</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
