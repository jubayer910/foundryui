import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Status pill. No leading dot by design: put a meaningful icon inside if a glyph is needed.
const badgeVariants = cva(
  "inline-flex h-6 w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-xs font-medium [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-border bg-secondary text-fu-body",
        brand: "border-[color-mix(in_srgb,var(--fu-accent)_18%,transparent)] bg-fu-accent-soft text-fu-accent-text",
        success: "border-[color-mix(in_srgb,var(--fu-positive)_18%,transparent)] bg-fu-positive-soft text-fu-positive-text",
        destructive: "border-[color-mix(in_srgb,var(--fu-negative)_18%,transparent)] bg-fu-negative-soft text-fu-negative-text",
        warning: "border-[color-mix(in_srgb,var(--fu-warning)_20%,transparent)] bg-fu-warning-soft text-fu-warning-text",
        outline: "border-input text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";
  return <Comp data-slot="badge" data-variant={variant ?? "default"} className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
