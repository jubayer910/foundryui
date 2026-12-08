import { TrendLineHighlight } from "@/components/ui/trend-line-highlight";

export default function TrendLineHighlightDemo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6">
      <div className="mb-8 flex items-baseline justify-between">
        <div>
          <h3 className="text-sm font-medium text-foreground">Active users</h3>
          <p className="text-xs text-muted-foreground">Weekly, this year vs last year</p>
        </div>
        <span className="text-xl font-medium tabular-nums text-foreground">9,412</span>
      </div>
      <TrendLineHighlight />
    </div>
  );
}
