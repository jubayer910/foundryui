import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icons";

// Search input with a leading icon and a shortcut hint. Input props go to the <input>; className styles the wrapper.
function SearchField({
  shortcut = "⌘K",
  className,
  placeholder = "Search",
  ...props
}: React.ComponentProps<"input"> & { shortcut?: string }) {
  return (
    <label
      data-slot="search-field"
      className={cn(
        "flex h-9 w-full max-w-72 items-center gap-2 rounded-sm border border-input bg-card pl-2.5 pr-1.5 text-sm transition-[border-color] motion-reduce:transition-none focus-within:border-ring has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-[3px] has-[input[aria-invalid=true]]:ring-destructive/20",
        className,
      )}
    >
      <Icon name="search" size={16} className="shrink-0 text-muted-foreground" />
      <input
        type="search"
        data-slot="search-field-input"
        placeholder={placeholder}
        className="w-full min-w-0 bg-transparent text-foreground outline-none placeholder:text-fu-faint"
        {...props}
      />
      {shortcut && (
        <kbd
          data-slot="search-field-shortcut"
          className="rounded-xs border border-border bg-fu-sunken px-1.5 py-0.5 font-fu-mono text-[11px] text-muted-foreground"
        >
          {shortcut}
        </kbd>
      )}
    </label>
  );
}

export { SearchField };
