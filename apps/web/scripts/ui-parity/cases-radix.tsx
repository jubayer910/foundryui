// Old (registry/components, base-ui) vs new shadcn-structured (registry/ui, Radix) renders: select, switch, checkbox,
// tooltip, dropdown-menu.
import * as React from "react";
import { Select as OldSelect } from "../../registry/components/select";
import { Switch as OldSwitch } from "../../registry/components/switch";
import { Checkbox as OldCheckbox } from "../../registry/components/checkbox";
import { Tooltip as OldTooltip } from "../../registry/components/tooltip";
import { DropdownMenu as OldDropdownMenu, type MenuEntry } from "../../registry/components/dropdown-menu";
import { Button as OldButton } from "../../registry/components/button";
import { Icon } from "../../registry/ui/icons";
import { Button } from "../../registry/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../registry/ui/select";
import { Switch } from "../../registry/ui/switch";
import { Checkbox } from "../../registry/ui/checkbox";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../registry/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../../registry/ui/dropdown-menu";

export type Case = { id: string; old: React.ReactNode; next: React.ReactNode; open?: string; hover?: boolean; wait?: number; clip?: { x: number; y: number; width: number; height: number } };

const options = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last quarter" },
  { value: "ytd", label: "Year to date" },
];

// `stayOpen` (overlay shot only) opens on the click as usual but ignores close requests: Radix Select closes on window
// resize, and puppeteer's clipped screenshot resizes the viewport, so an uncontrolled Select is caught mid-close.
const NewSelect = ({ defaultValue, stayOpen }: { defaultValue?: string; stayOpen?: boolean }) => {
  const [open, setOpen] = React.useState(false);
  const pin = stayOpen ? { open, onOpenChange: (v: boolean) => v && setOpen(true) } : {};
  return (
  <Select defaultValue={defaultValue ?? options[0].value} {...pin}>
    <SelectTrigger aria-label="Range">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {options.map((o) => (
        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
      ))}
    </SelectContent>
  </Select>
  );
};

const menu: MenuEntry[] = [
  { label: "Edit invoice", icon: "invoice", shortcut: "⌘E" },
  { label: "Duplicate", icon: "copy", shortcut: "⌘D" },
  { label: "Download PDF", icon: "download" },
  "separator",
  { label: "Delete", icon: "x", danger: true, shortcut: "⌫" },
];

const NewMenu = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button id="dd" variant="outline">Actions</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      {menu.map((it, i) =>
        it === "separator" ? (
          <DropdownMenuSeparator key={i} />
        ) : (
          <DropdownMenuItem key={it.label} variant={it.danger ? "destructive" : "default"}>
            {it.icon && <Icon name={it.icon} size={16} />}
            {it.label}
            {it.shortcut && <DropdownMenuShortcut>{it.shortcut}</DropdownMenuShortcut>}
          </DropdownMenuItem>
        ),
      )}
    </DropdownMenuContent>
  </DropdownMenu>
);

const label = "inline-flex cursor-pointer items-center gap-2.5 text-sm text-fu-body";

export const CASES: Case[] = [
  {
    id: "select",
    old: (
      <div className="flex items-center gap-3">
        <OldSelect options={options} ariaLabel="Range" />
        <OldSelect options={options} defaultValue="90d" ariaLabel="Range" />
      </div>
    ),
    next: (
      <div className="flex items-center gap-3">
        <NewSelect />
        <NewSelect defaultValue="90d" />
      </div>
    ),
  },
  {
    id: "switch",
    old: (
      <div className="flex items-center gap-6">
        <OldSwitch label="Email alerts" />
        <OldSwitch label="Weekly digest" defaultChecked />
        <OldSwitch />
      </div>
    ),
    next: (
      <div className="flex items-center gap-6">
        <label className={label}><Switch />Email alerts</label>
        <label className={label}><Switch defaultChecked />Weekly digest</label>
        <label className={label}><Switch /></label>
      </div>
    ),
  },
  {
    id: "checkbox",
    old: (
      <div className="flex items-center gap-6">
        <OldCheckbox label="Remember me" />
        <OldCheckbox label="Send receipt" defaultChecked />
        <OldCheckbox defaultChecked />
      </div>
    ),
    next: (
      <div className="flex items-center gap-6">
        <label className={label}><Checkbox />Remember me</label>
        <label className={label}><Checkbox defaultChecked />Send receipt</label>
        <label className={label}><Checkbox defaultChecked /></label>
      </div>
    ),
  },
  {
    id: "select-open",
    old: (
      <div className="p-8">
        <div id="sel" className="inline-flex">
          <OldSelect options={options} defaultValue="30d" ariaLabel="Range" />
        </div>
      </div>
    ),
    next: (
      <div className="p-8">
        <div id="sel" className="inline-flex">
          <NewSelect defaultValue="30d" stayOpen />
        </div>
      </div>
    ),
    open: "sel",
    wait: 700,
    clip: { x: 0, y: 0, width: 360, height: 280 },
  },
  {
    id: "dropdown-open",
    old: (
      <div className="p-8 pl-[240px]">
        <OldDropdownMenu trigger={<OldButton id="dd" variant="secondary">Actions</OldButton>} items={menu} />
      </div>
    ),
    next: (
      <div className="p-8 pl-[240px]">
        <NewMenu />
      </div>
    ),
    open: "dd",
    wait: 700,
    clip: { x: 0, y: 0, width: 520, height: 320 },
  },
  {
    id: "tooltip-open",
    old: (
      <div className="p-8 pt-24 pl-24">
        <OldTooltip content="Copy invoice link">
          <OldButton id="tt" variant="secondary">Share</OldButton>
        </OldTooltip>
      </div>
    ),
    next: (
      <div className="p-8 pt-24 pl-24">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button id="tt" variant="outline">Share</Button>
          </TooltipTrigger>
          <TooltipContent>Copy invoice link</TooltipContent>
        </Tooltip>
      </div>
    ),
    open: "tt",
    hover: true,
    wait: 900,
    clip: { x: 0, y: 0, width: 360, height: 200 },
  },
];
