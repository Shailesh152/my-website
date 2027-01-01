import { siteContent } from "@/content/site";
import { workspaceKpis, workspacePreview } from "@/content/workspace-preview";
import { CountUp } from "@/components/MotionPrimitives";
import { TrendChart } from "@/components/TrendChart";

/** Shared dashboard pieces, used by the homepage previews and the MIS Workspace. */

const panel = "flex flex-col rounded-2xl border border-brand-border bg-white p-5 sm:p-6";

export function WorkspacePanel({ title, note, className = "", children }: {
  title: string;
  note?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${panel} ${className}`}>
      <h3 className="font-bold text-brand-text">{title}</h3>
      {note && <p className="mt-0.5 text-sm text-brand-secondary-text">{note}</p>}
      {children}
    </section>
  );
}

export function KpiRow() {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {workspaceKpis.map((kpi) => (
        <div key={kpi.label} className="flex flex-col rounded-2xl border border-brand-border bg-white p-4 sm:p-5">
          <dt className="text-[13px] font-medium sm:text-sm text-brand-secondary-text">{kpi.label}</dt>
          <dd className="mt-2 text-2xl font-bold leading-8 tracking-tight text-brand-text sm:text-[1.75rem]"><CountUp value={kpi.value} /></dd>
          <dd className="mt-1 text-xs text-brand-secondary-text">{kpi.note}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TrendPanel({ className }: { className?: string }) {
  return (
    <WorkspacePanel title="Working capital trend" note="Synthetic monthly view, sample index" className={className}>
      <TrendChart className="h-44 sm:h-56" />
    </WorkspacePanel>
  );
}

/** Work waiting on someone is the one status that stands out. */
export function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-block shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
      status === "Ready for Review" ? "bg-brand-tint-coral text-brand-text" : "bg-brand-tint-blue text-brand-primary"
    }`}>
      {status}
    </span>
  );
}

export function ActivityList() {
  return (
    <ul className="divide-y divide-brand-border">
      {workspacePreview.workflows.map((row) => (
        <li key={row.label} className="flex flex-col items-start justify-between gap-2 py-3.5 last:pb-0 sm:flex-row sm:items-center sm:gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-brand-text">{row.label}</p>
            <p className="mt-0.5 text-xs text-brand-secondary-text">{row.tool}</p>
          </div>
          <StatusPill status={row.status} />
        </li>
      ))}
    </ul>
  );
}

export function WorkspaceTitle() {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-xs text-brand-secondary-text">Operations workspace</p>
        <p className="mt-0.5 font-heading text-lg font-bold tracking-tight text-brand-text">Monthly close overview</p>
      </div>
      <span className="shrink-0 rounded-full bg-brand-tint-blue px-2.5 py-1 text-xs font-semibold text-brand-primary">On track</span>
    </div>
  );
}

export const previewLabel = siteContent.mode === "demo"
  ? "Illustrative workspace preview · DEMO"
  : "Illustrative workspace preview";
