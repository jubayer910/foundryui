import { DonutChart } from "@/components/ui/donut-chart";

export default function DonutChartDemo() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6">
      <h3 className="mb-4 text-sm font-medium text-foreground">Traffic sources</h3>
      <DonutChart />
    </div>
  );
}
