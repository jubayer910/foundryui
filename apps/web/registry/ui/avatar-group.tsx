import * as React from "react";

import { cn } from "@/lib/utils";

const TINTS = [1, 2, 3, 4, 5].map((n) => "var(--fu-tint-" + n + ")");

function initials(n: string) {
  return n
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function AvatarGroup({
  names,
  max = 4,
  size = 28,
  className,
  ...props
}: React.ComponentProps<"div"> & { names: string[]; max?: number; size?: number }) {
  const shown = names.slice(0, max);
  const rest = names.length - shown.length;
  return (
    <div data-slot="avatar-group" className={cn("flex items-center", className)} {...props}>
      {shown.map((n, i) => (
        <span
          key={n}
          title={n}
          data-slot="avatar-group-item"
          className="-ml-2 flex items-center justify-center rounded-full font-medium text-fu-body ring-2 ring-card first:ml-0"
          style={{ width: size, height: size, fontSize: size * 0.38, background: TINTS[i % TINTS.length] }}
        >
          {initials(n)}
        </span>
      ))}
      {rest > 0 && (
        <span
          data-slot="avatar-group-count"
          className="-ml-2 flex items-center justify-center rounded-full bg-secondary font-medium text-muted-foreground ring-2 ring-card"
          style={{ width: size, height: size, fontSize: size * 0.36 }}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}

export { AvatarGroup };
