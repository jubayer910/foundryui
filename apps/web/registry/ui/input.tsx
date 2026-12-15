import * as React from "react";

import { cn } from "@/lib/utils";

// A bare <input>, as in shadcn/ui: put <Label>, hints and icons around it (see the demo for a leading icon).
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-9 w-full min-w-0 rounded-sm border border-input bg-card px-2.5 text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-150 motion-reduce:transition-none",
        "placeholder:text-fu-faint file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:opacity-50",
        "focus-visible:border-ring focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fu-accent)_14%,transparent)]",
        "aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
