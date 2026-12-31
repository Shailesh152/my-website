"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, FileSpreadsheet, GitBranch, MailCheck, ShieldCheck } from "lucide-react";
import { siteContent } from "@/content/site";

export function HeroVisual() {
  const isDemo = siteContent.mode === "demo";
  const prefersReduced = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-xl">
      {isDemo && (
        <p className="mb-3 inline-flex rounded-full border border-brand-secondary/40 bg-brand-cta-text/70 px-3 py-1.5 text-[11px] font-bold leading-relaxed text-brand-primary">
          DEMO ONLY — illustrative interface with synthetic status labels; not a live or client system.
        </p>
      )}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-secondary/35 bg-white p-4 shadow-[0_30px_90px_rgba(74,38,53,0.16)] sm:p-5">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-brand-secondary/10 via-brand-background/40 to-transparent" />
        <div className="relative flex items-center justify-between border-b border-brand-secondary/20 pb-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-brand-secondary uppercase">Operations workspace</p>
            <p className="mt-1 text-sm font-bold text-brand-text">Monthly close overview</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-secondary/30 bg-brand-background px-2.5 py-1.5 text-[10px] font-bold text-brand-primary">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-brand-secondary" />
            ON TRACK
          </span>
        </div>
        <div className="relative mt-4 grid grid-cols-3 gap-2">
          {[
            ["₹ 18.4L", "Revenue"],
            ["₹ 11.2L", "Expenses"],
            ["₹ 7.2L", "Net activity"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-xl border border-brand-secondary/20 bg-brand-background/55 px-3 py-3">
              <p className="text-sm font-bold tracking-tight text-brand-primary sm:text-base">{value}</p>
              <p className="mt-1 text-[9px] font-semibold text-brand-secondary-text sm:text-[10px]">{label}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-3 rounded-xl border border-brand-secondary/20 p-3.5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold text-brand-secondary-text">WORKING CAPITAL TREND</p>
              <p className="mt-1 text-xs font-bold text-brand-text">Synthetic monthly view</p>
            </div>
            <p className="text-[10px] font-semibold text-brand-secondary">Apr — Sep</p>
          </div>
          <div
            className="mt-4 flex h-20 items-end gap-2"
            role="img"
            aria-label="Synthetic working capital trend chart; illustrative data only"
          >
            {[42, 58, 49, 68, 76, 62].map((height, index) => (
              <div key={index} className="group flex h-full flex-1 items-end">
                <motion.div
                  className="dashboard-chart-bar origin-bottom w-full rounded-t-md bg-brand-secondary/55 transition-colors duration-500 group-hover:bg-brand-primary"
                  style={{ height: `${height}%` }}
                  initial={prefersReduced ? false : { scaleY: 0.12, opacity: 0.65 }}
                  whileInView={prefersReduced ? undefined : { scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="relative mt-3 space-y-2">
          {[
            { label: "Bank & Ledger Reconciliation", tool: "Zoho Books / Tally", status: "Reconciled" },
            { label: "GST & TDS Working Sheet", tool: "Excel / Sheets", status: "Ready for Review" },
            { label: "Invoice & Payment Reminders", tool: "Automated Flow", status: "Active" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl border border-brand-secondary/15 bg-brand-background/45 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-secondary hover:text-brand-primary transition-colors" />
                <div>
                  <p className="text-xs font-semibold text-brand-text">
                    {row.label}
                  </p>
                  <p className="text-[11px] text-brand-secondary-text">{row.tool}</p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-brand-primary">
                {row.status}
              </span>
            </div>
          ))}
        </div>

        {/* Mini Workflow Diagram */}
        <div className="mt-3 rounded-xl border border-brand-secondary/20 bg-brand-background/40 p-3.5">
          <p className="mb-2.5 text-[11px] font-bold tracking-wide text-brand-secondary-text uppercase">
            Example Automation Pipeline
          </p>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-brand-secondary/20 bg-white p-2">
              <FileSpreadsheet className="mx-auto h-4 w-4 text-brand-secondary hover:text-brand-primary transition-colors" />
              <p className="mt-1 text-[11px] font-semibold text-brand-text">
                1. Capture
              </p>
              <p className="text-[10px] text-brand-secondary-text">Bills &amp; Docs</p>
            </div>
            <div className="rounded-lg border border-brand-secondary/20 bg-white p-2">
              <GitBranch className="mx-auto h-4 w-4 text-brand-secondary hover:text-brand-primary transition-colors" />
              <p className="mt-1 text-[11px] font-semibold text-brand-text">
                2. Validate
              </p>
              <p className="text-[10px] text-brand-secondary-text">Rules &amp; Ledger</p>
            </div>
            <div className="rounded-lg border border-brand-secondary/20 bg-white p-2">
              <MailCheck className="mx-auto h-4 w-4 text-brand-secondary hover:text-brand-primary transition-colors" />
              <p className="mt-1 text-[11px] font-semibold text-brand-text">
                3. Dispatch
              </p>
              <p className="text-[10px] text-brand-secondary-text">MIS &amp; Alerts</p>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-between text-[10px] text-brand-secondary-text">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-secondary" />
            {isDemo ? "Illustrative workspace preview · DEMO" : "Illustrative workspace preview"}
          </span>
          <span>Accounting + Software</span>
        </div>
      </div>
    </div>
  );
}
