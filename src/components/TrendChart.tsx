"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { workspacePreview } from "@/content/workspace-preview";
import { DURATION, EASE_BRAND, REVEAL_VIEWPORT } from "@/lib/motion";

const { trend } = workspacePreview;
const peak = trend.reduce((best, point) => (point.value > best.value ? point : best));
const SCALE_MAX = 80;
const ticks = [20, 40, 60, 80];
const y = (value: number) => (value / SCALE_MAX) * 100;
const x = (index: number) => ((index + 0.5) / trend.length) * 100;
const linePath = trend.map((point, index) => `${index === 0 ? "M" : "L"}${x(index)} ${100 - y(point.value)}`).join(" ");
const areaPath = `${linePath} L${x(trend.length - 1)} 100 L${x(0)} 100 Z`;

// The plot area is what gets observed: marks start at zero size, which browsers may never report as visible.
const lineVariants = {
  hidden: { clipPath: "inset(0% 100% 0% 0%)" },
  visible: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: DURATION.chart, ease: EASE_BRAND } },
};
/** Single-series sample trend. Cobalt carries the data; coral marks only the highest month. */
export function TrendChart({ className = "h-44" }: { className?: string }) {
  const fillId = useId();
  return (
    <figure>
      <motion.div
        className={`relative ml-7 mt-10 border-b border-brand-border ${className}`}
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
      >
        {ticks.map((tick) => (
          <div key={tick} className="absolute inset-x-0 border-t border-brand-border/70" style={{ bottom: `${y(tick)}%` }}>
            <span className="absolute -left-7 -top-2 text-[11px] leading-4 tabular-nums text-brand-secondary-text">{tick}</span>
          </div>
        ))}
        <motion.svg
          data-reveal
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          variants={lineVariants}
        >
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="[stop-color:var(--color-brand-primary)]" stopOpacity={0.16} />
              <stop offset="100%" className="[stop-color:var(--color-brand-primary)]" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${fillId})`} />
          <path d={linePath} fill="none" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-brand-primary" />
        </motion.svg>
        <div className="absolute inset-0 flex">
          {trend.map((point) => {
            const isPeak = point === peak;
            return (
              <div key={point.month} className="group relative flex h-full flex-1 items-end justify-center">
                <span
                  className={`absolute h-3 w-3 translate-y-1/2 rounded-full border-2 border-white ${isPeak ? "bg-brand-coral" : "bg-brand-primary"}`}
                  style={{ bottom: `${y(point.value)}%` }}
                />
                <span
                  className={`pointer-events-none absolute z-10 mb-2 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[11px] font-semibold transition-opacity duration-200 ${
                    isPeak ? "bg-brand-tint-coral text-brand-text" : "bg-brand-text text-white opacity-0 group-hover:opacity-100"
                  }`}
                  style={{ bottom: `${y(point.value)}%` }}
                >
                  {isPeak ? `Peak ${point.value}` : point.value}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
      <div className="ml-7 mt-2.5 flex text-center text-[11px] text-brand-secondary-text" aria-hidden="true">
        {trend.map((point) => <span key={point.month} className="flex-1">{point.month}</span>)}
      </div>
      <div className="sr-only">
        <table>
          <caption>Synthetic working capital trend, sample index; illustrative data only</caption>
          <thead><tr><th scope="col">Month</th><th scope="col">Sample index</th></tr></thead>
          <tbody>
            {trend.map((point) => (
              <tr key={point.month}><th scope="row">{point.month}</th><td>{point.value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
