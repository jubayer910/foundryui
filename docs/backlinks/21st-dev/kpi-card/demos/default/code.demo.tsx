import { KpiCard } from "@/components/ui/kpi-card";

export default function KpiCardDemo() {
  return (
    <div className="grid w-full max-w-5xl gap-4 sm:grid-cols-3">
      <KpiCard label="Revenue" value="$84,210" delta={12.4} />
      <KpiCard label="Active users" value="18,402" delta={4.1} />
      <KpiCard label="Refunds" value="$1,930" delta={-2.7} caption="vs last week" />
    </div>
  );
}
