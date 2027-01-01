"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileSpreadsheet, GitBranch, MailCheck } from "lucide-react";
import { workspacePreview } from "@/content/workspace-preview";
import { Stagger, StaggerItem } from "@/components/MotionPrimitives";
import { RevenueDonut } from "@/components/RevenueDonut";
import { ActivityList, KpiRow, previewLabel, StatusPill, TrendPanel, WorkspacePanel, WorkspaceTitle } from "@/components/WorkspacePanels";
import { DURATION, EASE_BRAND } from "@/lib/motion";

const tabs = ["Overview", "Close status", "Automation pipeline"] as const;
const pipelineIcons = [FileSpreadsheet, GitBranch, MailCheck];

/** Kept deliberately small: four KPIs, one main chart, one summary chart and recent activity. */
function Overview() {
  return (
    <div className="grid gap-3 sm:gap-5 lg:grid-cols-3">
      <div className="lg:col-span-3"><KpiRow /></div>
      <TrendPanel className="lg:col-span-2" />
      <WorkspacePanel title="Share of revenue" note="From the sample figures above">
        <RevenueDonut className="my-auto pt-6 lg:py-6" />
      </WorkspacePanel>
      <WorkspacePanel title="Recent activity" className="lg:col-span-3">
        <div className="mt-2"><ActivityList /></div>
      </WorkspacePanel>
    </div>
  );
}

function CloseStatus() {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand-border bg-white">
      <table className="w-full text-left text-sm sm:table-fixed">
        <caption className="sr-only">Sample month-end workflows and their illustrative status</caption>
        <thead className="bg-brand-background text-brand-secondary-text">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Workflow</th>
            <th scope="col" className="hidden px-5 py-3 font-semibold sm:table-cell">Tool</th>
            <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-border">
          {workspacePreview.workflows.map((row) => (
            <tr key={row.label} className="transition-colors hover:bg-brand-background">
              <th scope="row" className="px-4 py-4 font-semibold text-brand-text sm:px-5">
                {row.label}
                <span className="mt-0.5 block font-normal text-brand-secondary-text sm:hidden">{row.tool}</span>
              </th>
              <td className="hidden px-5 py-4 text-brand-secondary-text sm:table-cell">{row.tool}</td>
              <td className="px-4 py-4 sm:px-5">
                <StatusPill status={row.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pipeline() {
  return (
    <Stagger as="ol" className="grid gap-4 sm:grid-cols-3">
      {workspacePreview.pipeline.map((step, index) => {
        const Icon = pipelineIcons[index];
        return (
          <StaggerItem as="li" key={step.title} className="rounded-2xl border border-brand-border bg-white p-5">
            <span className="icon-tile"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <p className="mt-5 font-heading font-bold text-brand-text">{step.title}</p>
            <p className="mt-1 text-sm text-brand-secondary-text">{step.detail}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

const panels = [Overview, CloseStatus, Pipeline];

export function MisDashboard() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const Panel = panels[active];

  function handleKeyDown(event: React.KeyboardEvent) {
    const next = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="premium-card overflow-hidden shadow-raised">
      <div className="px-4 pt-5 sm:px-8 sm:pt-7"><WorkspaceTitle /></div>

      <div
        role="tablist"
        aria-label="Workspace views"
        onKeyDown={handleKeyDown}
        className="mt-4 grid grid-cols-3 border-b border-brand-border px-2 sm:flex sm:gap-8 sm:px-8"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab}
            ref={(node) => { tabRefs.current[index] = node; }}
            type="button"
            role="tab"
            id={`workspace-tab-${index}`}
            aria-label={tab}
            aria-selected={active === index}
            aria-controls="workspace-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            className={`relative min-h-12 cursor-pointer whitespace-nowrap px-1 text-[12px] font-semibold transition-colors focus-visible:-outline-offset-2 sm:px-0 sm:text-sm ${
              active === index ? "text-brand-primary" : "text-brand-secondary-text hover:text-brand-text"
            }`}
          >
            {tab === "Automation pipeline" ? (
              <>
                <span className="sm:hidden">Automation</span>
                <span className="hidden sm:inline">Automation pipeline</span>
              </>
            ) : tab}
            {active === index && (
              <motion.span
                layoutId="workspace-tab-indicator"
                className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-brand-primary"
                transition={{ duration: DURATION.menu, ease: EASE_BRAND }}
              />
            )}
          </button>
        ))}
      </div>

      <div
        key={active}
        role="tabpanel"
        id="workspace-panel"
        aria-labelledby={`workspace-tab-${active}`}
        tabIndex={0}
        className="page-enter bg-brand-background p-4 focus-visible:-outline-offset-2 sm:p-8 lg:min-h-[30rem]"
      >
        <Panel />
      </div>

      <p className="border-t border-brand-border px-4 py-3.5 text-xs text-brand-secondary-text sm:px-8">{previewLabel}</p>
    </div>
  );
}
