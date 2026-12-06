"use client";
import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * A Link that prefetches on intent (hover, focus or touch) instead of on sight.
 *
 * Next prefetches every Link that scrolls into view. The sidebar alone holds ~35 links and the library grid a
 * card link per item, so each page load fired 50+ background requests, several to dynamic routes (/pricing,
 * /account, /admin) that render on the Worker. That queue made /api/usage and the session check take 1.5-4.7 s
 * on the live site (Dec 2026). Prefetching on intent still makes the click instant.
 */
export function HoverLink({ onMouseEnter, onFocus, onTouchStart, ...props }: ComponentProps<typeof Link>) {
  const [warm, setWarm] = useState(false);
  return (
    <Link
      {...props}
      prefetch={warm ? null : false}
      onMouseEnter={(e) => { setWarm(true); onMouseEnter?.(e); }}
      onFocus={(e) => { setWarm(true); onFocus?.(e); }}
      onTouchStart={(e) => { setWarm(true); onTouchStart?.(e); }}
    />
  );
}
