"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

import { cn } from "@/lib/utils";

// Single-choice segmented control on Radix ToggleGroup, with a sliding thumb behind the active item.
// The active item cannot be toggled off: a click on it keeps the value.
function SegmentedControl({
  options,
  defaultValue,
  value: valueProp,
  onChange,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  options: string[];
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]);
  const value = valueProp ?? inner;
  const index = Math.max(0, options.indexOf(value));
  return (
    <ToggleGroupPrimitive.Root
      type="single"
      data-slot="segmented-control"
      value={value}
      onValueChange={(v) => {
        if (!v) return;
        setInner(v);
        onChange?.(v);
      }}
      className={cn("relative inline-grid h-8 rounded-sm bg-secondary p-0.5", className)}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`, ...style }}
      {...props}
    >
      <span
        aria-hidden="true"
        data-slot="segmented-control-thumb"
        className="absolute inset-y-0.5 left-0.5 rounded-[calc(var(--fu-radius-sm)-2px)] border border-border bg-card shadow-fu-card transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{ width: `calc((100% - 4px) / ${options.length})`, transform: `translateX(${index * 100}%)` }}
      />
      {options.map((o) => (
        <ToggleGroupPrimitive.Item
          key={o}
          value={o}
          data-slot="segmented-control-item"
          className="relative z-10 rounded-[calc(var(--fu-radius-sm)-2px)] px-3 text-[13px] font-medium text-muted-foreground outline-none transition-colors focus-visible:outline-2 focus-visible:outline-ring hover:text-fu-body data-[state=on]:text-foreground data-[state=on]:hover:text-foreground"
        >
          {o}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}

export { SegmentedControl };
