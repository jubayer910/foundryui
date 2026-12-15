// Design preview, not a parity case: Button with icons, current padding ("old") vs shadcn's icon-aware padding ("next").
import * as React from "react";
import { Icon } from "../../registry/components/icons";
import { Button } from "../../registry/ui/button";
import type { Case } from "./cases";

const plus = <Icon name="plus" size={16} />;
const arrow = <Icon name="chevron-right" size={16} />;
const row = (pad: Record<"sm" | "default" | "lg", string>) => (
  <div className="flex flex-col gap-4">
    {(["sm", "default", "lg"] as const).map((s) => (
      <div key={s} className="flex items-center gap-3">
        <Button size={s}>Save changes</Button>
        <Button size={s} variant="brand" className={pad[s]}>{plus}New invoice</Button>
        <Button size={s} variant="outline" className={pad[s]}>Continue{arrow}</Button>
        <Button size={s} variant="secondary" className={pad[s]}>{plus}Add</Button>
      </div>
    ))}
  </div>
);

export const CASES: Case[] = [
  {
    id: "icon-padding",
    old: row({ sm: "", default: "", lg: "" }),
    next: row({ sm: "has-[>svg]:px-2.5", default: "has-[>svg]:px-3", lg: "has-[>svg]:px-4" }),
  },
];
