// Old (registry/components) vs new shadcn-structured (registry/ui) renders of the same states.
import * as React from "react";
import { Button as OldButton } from "../../registry/components/button";
import { Badge as OldBadge } from "../../registry/components/badge";
import { Input as OldInput } from "../../registry/components/input";
import { Tabs as OldTabs } from "../../registry/components/tabs";
import { Dialog as OldDialog } from "../../registry/components/dialog";
import { Icon } from "../../registry/components/icons";
import { Button } from "../../registry/ui/button";
import { Badge } from "../../registry/ui/badge";
import { Input } from "../../registry/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../registry/ui/tabs";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../registry/ui/dialog";

const plus = <Icon name="plus" size={16} />;
const tabItems = [
  { value: "overview", label: "Overview", content: "Revenue grew 12% against last month." },
  { value: "activity", label: "Activity", content: "No activity yet." },
  { value: "settings", label: "Settings", content: "Settings" },
];

export type Case = { id: string; old: React.ReactNode; next: React.ReactNode; open?: string; hover?: boolean; wait?: number; clip?: { x: number; y: number; width: number; height: number } };

export const CASES: Case[] = [
  {
    id: "button",
    old: (
      <div className="flex flex-wrap items-center gap-3">
        <OldButton>Save changes</OldButton>
        <OldButton variant="accent" leading={plus}>New invoice</OldButton>
        <OldButton variant="secondary">Cancel</OldButton>
        <OldButton variant="ghost">Skip</OldButton>
        <OldButton variant="danger">Delete</OldButton>
        <OldButton size="sm">Small</OldButton>
        <OldButton size="lg">Large</OldButton>
        <OldButton disabled>Disabled</OldButton>
      </div>
    ),
    next: (
      <div className="flex flex-wrap items-center gap-3">
        <Button>Save changes</Button>
        <Button variant="brand">{plus}New invoice</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="ghost">Skip</Button>
        <Button variant="destructive">Delete</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
      </div>
    ),
  },
  {
    id: "badge",
    old: (
      <div className="flex flex-wrap items-center gap-2">
        <OldBadge>Draft</OldBadge>
        <OldBadge tone="accent">New</OldBadge>
        <OldBadge tone="positive">Paid</OldBadge>
        <OldBadge tone="negative">Overdue</OldBadge>
        <OldBadge tone="warning">Pending</OldBadge>
      </div>
    ),
    next: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Draft</Badge>
        <Badge variant="brand">New</Badge>
        <Badge variant="success">Paid</Badge>
        <Badge variant="destructive">Overdue</Badge>
        <Badge variant="warning">Pending</Badge>
      </div>
    ),
  },
  {
    id: "input",
    old: (
      <div className="flex w-[320px] flex-col gap-4 [&_label]:leading-5">
        <OldInput label="Workspace name" placeholder="Acme Inc." hint="Shown on invoices." />
        <OldInput label="Search" leadingIcon="search" placeholder="Search customers" />
        <OldInput label="Email" defaultValue="anna@" error="Enter a full email address." />
      </div>
    ),
    next: (
      <div className="flex w-[320px] flex-col gap-4 [&_label]:leading-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="n1" className="text-[13px] font-medium text-foreground">Workspace name</label>
          <Input id="n1" placeholder="Acme Inc." />
          <p className="text-xs text-muted-foreground">Shown on invoices.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="n2" className="text-[13px] font-medium text-foreground">Search</label>
          <div className="relative">
            <Icon name="search" size={16} className="pointer-events-none absolute left-2.75 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input id="n2" placeholder="Search customers" className="pl-8.5" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="n3" className="text-[13px] font-medium text-foreground">Email</label>
          <Input id="n3" defaultValue="anna@" aria-invalid />
          <p className="text-xs text-fu-negative-text">Enter a full email address.</p>
        </div>
      </div>
    ),
  },
  {
    id: "tabs",
    old: (
      <div className="w-[360px]">
        <OldTabs items={tabItems} />
      </div>
    ),
    next: (
      <div className="w-[360px]">
        <Tabs defaultValue="overview">
          <TabsList>
            {tabItems.map((t) => <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>)}
          </TabsList>
          {tabItems.map((t) => <TabsContent key={t.value} value={t.value}>{t.content}</TabsContent>)}
        </Tabs>
      </div>
    ),
  },
];

export const DIALOG_OLD = (
  <OldDialog
    trigger={<OldButton id="open">Delete invoice</OldButton>}
    title="Delete invoice INV-2041?"
    description="The invoice and its payment history are removed for everyone. This cannot be undone."
    footer={<><OldButton variant="secondary">Cancel</OldButton><OldButton variant="danger">Delete</OldButton></>}
  >
    <p className="text-sm text-fu-body">Customer: Northwind Traders · $4,280.00</p>
  </OldDialog>
);

export const DIALOG_NEW = (
  <Dialog>
    <DialogTrigger asChild>
      <Button id="open">Delete invoice</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete invoice INV-2041?</DialogTitle>
        <DialogDescription>The invoice and its payment history are removed for everyone. This cannot be undone.</DialogDescription>
      </DialogHeader>
      <p className="text-sm text-fu-body">Customer: Northwind Traders · $4,280.00</p>
      <DialogFooter>
        <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
        <Button variant="destructive">Delete</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

CASES.push({ id: "dialog", old: DIALOG_OLD, next: DIALOG_NEW, open: "open", clip: { x: 520, y: 250, width: 560, height: 400 } });
