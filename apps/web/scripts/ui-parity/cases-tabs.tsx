// Tabs with the sliding indicator: static frame and the frame after switching tab.
import * as React from "react";
import { Tabs as OldTabs } from "../../registry/components/tabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../registry/ui/tabs";
import type { Case } from "./cases";

const items = [
  { value: "overview", label: "Overview", content: "Revenue grew 12% against last month." },
  { value: "activity", label: "Activity", content: "No activity yet." },
  { value: "settings", label: "Settings", content: "Settings" },
];
const NewTabs = ({ id }: { id?: string }) => (
  <Tabs defaultValue="overview" className="gap-0">
    <TabsList>{items.map((i) => <TabsTrigger key={i.value} value={i.value} id={i.value === "settings" ? id : undefined}>{i.label}</TabsTrigger>)}</TabsList>
    {items.map((i) => <TabsContent key={i.value} value={i.value} className="pt-4">{i.content}</TabsContent>)}
  </Tabs>
);
// old Tabs has no trigger ids: wrap so the harness can click the third tab by id
const OldWithId = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { const t = ref.current?.querySelectorAll('[role="tab"]')[2]; if (t) t.id = "switch"; }, []);
  return <div ref={ref}><OldTabs items={items} /></div>;
};
const frame = (n: React.ReactNode) => <div className="bg-card p-4" style={{ width: 420 }}>{n}</div>;

export const CASES: Case[] = [
  { id: "tabs-static", old: <div className="w-[388px]"><OldTabs items={items} /></div>, next: <div className="w-[388px]"><NewTabs /></div> },
  { id: "tabs-switched", old: frame(<OldWithId />), next: frame(<NewTabs id="switch" />), open: "switch", wait: 600, clip: { x: 0, y: 0, width: 420, height: 110 } },
];
