import { SendTimeHeatmap } from "@/components/ui/send-time-heatmap";

export default function SendTimeHeatmapDemo() {
  return (
    <div className="w-full max-w-3xl rounded-2xl border border-border bg-card p-6">
      <h3 className="mb-1 text-sm font-medium text-foreground">Best time to send</h3>
      <p className="mb-5 text-xs text-muted-foreground">Open rate by day and send time, last 90 days</p>
      <SendTimeHeatmap />
    </div>
  );
}
