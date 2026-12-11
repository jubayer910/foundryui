import { CohortRetentionGrid } from "@/components/ui/cohort-retention-grid";

export default function CohortRetentionGridDemo() {
  return (
    <div className="w-full max-w-3xl rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h3 className="mb-1 text-sm font-medium text-foreground">Customer retention</h3>
      <p className="mb-5 text-xs text-muted-foreground">Share of each signup cohort still active, by month</p>
      <CohortRetentionGrid />
    </div>
  );
}
