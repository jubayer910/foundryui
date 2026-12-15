"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-4", className)} {...props} />;
}

// Underline tabs with a sliding indicator: the list measures the active trigger and moves one 2px bar under it.
function TabsList({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [bar, setBar] = React.useState<{ left: number; width: number } | null>(null);
  React.useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    const measure = () => {
      const active = list.querySelector<HTMLElement>('[data-slot="tabs-trigger"][data-state="active"]');
      setBar(active ? { left: active.offsetLeft, width: active.offsetWidth } : null);
    };
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(list, { subtree: true, attributes: true, attributeFilter: ["data-state"] });
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => { mo.disconnect(); ro.disconnect(); };
  }, []);
  return (
    <TabsPrimitive.List ref={ref} data-slot="tabs-list" className={cn("relative flex gap-5 border-b border-border", className)} {...props}>
      {children}
      <span
        data-slot="tabs-indicator"
        aria-hidden="true"
        className={cn("pointer-events-none absolute -bottom-px h-0.5 rounded-full bg-foreground transition-[left,width] duration-200 ease-out motion-reduce:transition-none", !bar && "opacity-0")}
        style={bar ? { left: bar.left, width: bar.width } : undefined}
      />
    </TabsPrimitive.List>
  );
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-9 items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-muted-foreground outline-none transition-colors",
        "hover:text-fu-body focus-visible:text-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-foreground",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 text-sm text-fu-body outline-none", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
