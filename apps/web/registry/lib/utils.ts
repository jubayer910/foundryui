import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** shadcn/ui's class helper: clsx for conditions, tailwind-merge so a later class wins (`cn("px-4", "px-2")` → "px-2"). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
