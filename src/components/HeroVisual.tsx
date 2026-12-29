import React from "react";
import { CheckCircle2, FileSpreadsheet, GitBranch, MailCheck, ShieldCheck } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Main MIS & Operations Mockup Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-navy-900/5 dark:border-slate-800 dark:bg-navy-900 dark:shadow-black/30">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Operations &amp; MIS Workspace
            </p>
            <p className="text-sm font-semibold text-navy-900 dark:text-white">
              Monthly Close &amp; Workflow Status
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            On Track
          </span>
        </div>

        {/* Status Rows */}
        <div className="mt-4 space-y-2.5">
          {[
            { label: "Bank & Ledger Reconciliation", tool: "Zoho Books / Tally", status: "Reconciled" },
            { label: "GST & TDS Working Sheet", tool: "Excel / Sheets", status: "Ready for Review" },
            { label: "Invoice & Payment Reminders", tool: "Automated Flow", status: "Active" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-navy-950/60"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="text-xs font-medium text-navy-900 dark:text-slate-100">
                    {row.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{row.tool}</p>
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                {row.status}
              </span>
            </div>
          ))}
        </div>

        {/* Mini Workflow Diagram */}
        <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-navy-950">
          <p className="mb-2.5 text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Example Automation Pipeline
          </p>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-navy-900">
              <FileSpreadsheet className="mx-auto h-4 w-4 text-navy-700 dark:text-emerald-400" />
              <p className="mt-1 text-[11px] font-medium text-navy-900 dark:text-slate-200">
                1. Capture
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Bills &amp; Docs</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-navy-900">
              <GitBranch className="mx-auto h-4 w-4 text-navy-700 dark:text-emerald-400" />
              <p className="mt-1 text-[11px] font-medium text-navy-900 dark:text-slate-200">
                2. Validate
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Rules &amp; Ledger</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-navy-900">
              <MailCheck className="mx-auto h-4 w-4 text-navy-700 dark:text-emerald-400" />
              <p className="mt-1 text-[11px] font-medium text-navy-900 dark:text-slate-200">
                3. Dispatch
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">MIS &amp; Alerts</p>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            Illustrative workspace preview
          </span>
          <span>Accounting + Software</span>
        </div>
      </div>
    </div>
  );
}
