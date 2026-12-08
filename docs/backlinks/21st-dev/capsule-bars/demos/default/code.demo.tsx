import { CapsuleBars } from "@/components/ui/capsule-bars";

export default function CapsuleBarsDemo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-sm font-medium text-foreground">Monthly revenue</h3>
        <span className="text-xs text-muted-foreground">Hover a month</span>
      </div>
      <CapsuleBars />
    </div>
  );
}
