import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/icons";

const iconButtonVariants = cva(
  "relative inline-flex items-center justify-center rounded-sm border border-input bg-card text-fu-body transition-colors duration-150 motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  {
    variants: {
      size: {
        sm: "size-8",
        md: "size-9",
      },
    },
    defaultVariants: { size: "md" },
  },
);

function IconButton({
  icon,
  label,
  size,
  indicator,
  className,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof iconButtonVariants> & {
    icon: IconName;
    label: string;
    indicator?: boolean;
  }) {
  return (
    <button
      aria-label={label}
      data-slot="icon-button"
      data-size={size ?? "md"}
      className={cn(iconButtonVariants({ size }), className)}
      {...props}
    >
      <Icon name={icon} size={size === "sm" ? 16 : 18} />
      {indicator && (
        <span data-slot="icon-button-indicator" className="absolute right-2 top-2 size-1.5 rounded-full bg-brand ring-2 ring-card" />
      )}
    </button>
  );
}

export { IconButton, iconButtonVariants };
