import { RevenueDonut } from "@/components/RevenueDonut";
import { ActivityList, previewLabel, WorkspaceTitle } from "@/components/WorkspacePanels";
import { siteContent } from "@/content/site";

export function HeroVisual() {
  return (
    <figure className="mx-auto w-full max-w-lg">
      <div className="premium-card p-5 shadow-raised sm:p-7">
        <WorkspaceTitle />
        <p className="mt-6 text-sm font-semibold text-brand-text">Share of sample revenue</p>
        <RevenueDonut className="mt-3 rounded-2xl bg-brand-background p-5" />
        <p className="mb-1 mt-6 text-sm font-semibold text-brand-text">Recent activity</p>
        <ActivityList />
      </div>
      <figcaption className="mt-4 text-balance text-center text-xs leading-5 text-brand-secondary-text">
        {siteContent.mode === "demo"
          ? "DEMO ONLY — illustrative interface with synthetic status labels; not a live or client system."
          : previewLabel}
      </figcaption>
    </figure>
  );
}
