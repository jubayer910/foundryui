<script setup lang="ts">
/** The Vue twin of apps/web/registry/demos.tsx: same props, same wrappers, so screenshots line up. */
import Button from "@web/registry-vue/components/Button.vue";
import IconButton from "@web/registry-vue/components/IconButton.vue";
import Badge from "@web/registry-vue/components/Badge.vue";
import DeltaChip from "@web/registry-vue/components/DeltaChip.vue";
import Input from "@web/registry-vue/components/Input.vue";
import SearchField from "@web/registry-vue/components/SearchField.vue";
import Select from "@web/registry-vue/components/Select.vue";
import SegmentedControl from "@web/registry-vue/components/SegmentedControl.vue";
import Tabs from "@web/registry-vue/components/Tabs.vue";
import Switch from "@web/registry-vue/components/Switch.vue";
import Checkbox from "@web/registry-vue/components/Checkbox.vue";
import AvatarGroup from "@web/registry-vue/components/AvatarGroup.vue";
import Tooltip from "@web/registry-vue/components/Tooltip.vue";
import DropdownMenu from "@web/registry-vue/components/DropdownMenu.vue";
import Dialog from "@web/registry-vue/components/Dialog.vue";
import CapsuleBars from "@web/registry-vue/components/CapsuleBars.vue";
import StackedBlocks from "@web/registry-vue/components/StackedBlocks.vue";
import LineHighlight from "@web/registry-vue/components/LineHighlight.vue";
import Donut from "@web/registry-vue/components/Donut.vue";
import PillMeter from "@web/registry-vue/components/PillMeter.vue";
import HatchTrackList from "@web/registry-vue/components/HatchTrackList.vue";
import KpiCard from "@web/registry-vue/components/KpiCard.vue";
import RankedList from "@web/registry-vue/components/RankedList.vue";
import DataTable from "@web/registry-vue/components/DataTable.vue";
import EmptyState from "@web/registry-vue/components/EmptyState.vue";
import SidebarNav from "@web/registry-vue/components/SidebarNav.vue";
import Icon from "@web/registry-vue/components/Icon.vue";
import { iconNames } from "@web/registry-vue/components/icons";
import { cx } from "@web/registry-vue/components/cx";

defineProps<{ slug: string }>();
const row = "flex flex-wrap items-center gap-3";
const tokens = ["page", "surface", "line-strong", "ink", "muted", "accent", "accent-soft", "series-2", "series-3", "series-4", "positive", "negative"];
</script>

<template>
  <div v-if="slug === 'tokens'" class="grid w-full grid-cols-4 gap-2 sm:grid-cols-6">
    <div v-for="t in tokens" :key="t" class="flex flex-col gap-1.5">
      <span class="h-10 rounded-fu-sm border border-fu-line" :style="{ background: 'var(--fu-' + t + ')' }" />
      <span class="font-fu-mono text-[10px] text-fu-muted">{{ t }}</span>
    </div>
  </div>
  <code v-else-if="slug === 'cx'" class="rounded-fu-sm bg-fu-hover px-3 py-2 font-fu-mono text-xs text-fu-body">{{ 'cx("a", false && "b", "c") → "' + cx("a", false, "c") + '"' }}</code>
  <div v-else-if="slug === 'icons'" class="grid w-full grid-cols-6 gap-1 sm:grid-cols-10">
    <span v-for="n in iconNames" :key="n" :title="n" class="flex aspect-square items-center justify-center rounded-fu-sm text-fu-ink hover:bg-fu-hover"><Icon :name="n" :size="22" /></span>
  </div>
  <div v-else-if="slug === 'chart-kit' || slug === 'stacked-blocks'" class="w-full max-w-xl"><StackedBlocks /></div>
  <div v-else-if="slug === 'button'" :class="row">
    <Button><template #leading><Icon name="plus" :size="16" /></template>Add funds</Button>
    <Button variant="accent">Upgrade</Button>
    <Button variant="secondary"><template #leading><Icon name="download" :size="16" /></template>Export</Button>
    <Button variant="ghost">Cancel</Button>
    <Button variant="danger" size="sm">Delete</Button>
  </div>
  <div v-else-if="slug === 'icon-button'" :class="row"><IconButton icon="bell" label="Notifications" indicator /><IconButton icon="sliders" label="Filters" /><IconButton icon="more-horizontal" label="More" size="sm" /></div>
  <div v-else-if="slug === 'badge'" :class="row"><Badge tone="positive">Paid</Badge><Badge tone="warning">Pending</Badge><Badge tone="negative">Failed</Badge><Badge tone="accent">New</Badge><Badge>Draft</Badge></div>
  <div v-else-if="slug === 'delta-chip'" :class="row"><DeltaChip :value="12.4" /><DeltaChip :value="-3.1" /><DeltaChip :value="0.8" /></div>
  <div v-else-if="slug === 'input'" class="grid w-full max-w-md gap-4">
    <Input label="Workspace name" placeholder="Acme Inc." hint="Shown on invoices." />
    <Input label="Email" leading-icon="mail" model-value="finance@acme" error="Enter a valid email address." />
  </div>
  <SearchField v-else-if="slug === 'search-field'" class="max-w-80" />
  <div v-else-if="slug === 'select'" :class="row">
    <Select aria-label="Period" :options="[{ value: 'monthly', label: 'Monthly' }, { value: 'weekly', label: 'Weekly' }, { value: 'daily', label: 'Daily' }]" />
    <Select aria-label="Year" :options="[{ value: '2026', label: '2026' }, { value: '2025', label: '2025' }]" />
  </div>
  <SegmentedControl v-else-if="slug === 'segmented-control'" :options="['Daily', 'Weekly', 'Monthly']" default-value="Weekly" />
  <div v-else-if="slug === 'tabs'" class="w-full max-w-md">
    <Tabs :items="[{ value: 'o', label: 'Overview', content: 'Revenue is up 12% this month.' }, { value: 't', label: 'Transactions', content: '6 transactions need review.' }, { value: 's', label: 'Settings', content: 'Payout schedule: weekly.' }]" />
  </div>
  <div v-else-if="slug === 'switch'" class="flex flex-col gap-3"><Switch label="Email digests" default-checked /><Switch label="Payout alerts" /></div>
  <div v-else-if="slug === 'checkbox'" class="flex flex-col gap-3"><Checkbox label="Include refunds" default-checked /><Checkbox label="Show archived" /></div>
  <AvatarGroup v-else-if="slug === 'avatar-group'" :names="['Nadia Rahman', 'Leo Park', 'Sara Kim', 'Omar Faruk', 'Iris Chen', 'Ben Ode']" />
  <Tooltip v-else-if="slug === 'tooltip'" content="Export as CSV">
    <Button variant="secondary"><template #leading><Icon name="download" :size="16" /></template>Hover me</Button>
  </Tooltip>
  <DropdownMenu
    v-else-if="slug === 'dropdown-menu'"
    align="start"
    :items="[{ label: 'Duplicate', icon: 'copy', shortcut: '⌘D' }, { label: 'Export', icon: 'download', shortcut: '⌘E' }, { label: 'Share', icon: 'arrow-up-right' }, 'separator', { label: 'Delete', icon: 'x', danger: true }]"
  >
    <template #trigger><Button variant="secondary">Actions<template #trailing><Icon name="chevron-down" :size="14" /></template></Button></template>
  </DropdownMenu>
  <Dialog v-else-if="slug === 'dialog'" title="Invite teammates" description="They'll get access to this workspace and its reports.">
    <template #trigger><Button>Open dialog</Button></template>
    <Input label="Email addresses" placeholder="name@company.com" />
    <template #footer><Button variant="ghost">Cancel</Button><Button>Send invites</Button></template>
  </Dialog>
  <div v-else-if="slug === 'capsule-bars'" class="w-full max-w-xl"><CapsuleBars /></div>
  <div v-else-if="slug === 'line-highlight'" class="w-full max-w-xl pt-6"><LineHighlight /></div>
  <div v-else-if="slug === 'donut'" class="w-full max-w-md"><Donut /></div>
  <div v-else-if="slug === 'pill-meter'" class="w-full max-w-sm"><PillMeter :value="68" /></div>
  <div v-else-if="slug === 'hatch-track-list'" class="w-full max-w-sm"><HatchTrackList /></div>
  <div v-else-if="slug === 'kpi-card'" :class="row"><KpiCard label="Gross volume" value="$84,320" :delta="12.4" icon="wallet" /><KpiCard label="Refunds" value="$1,204" :delta="-3.1" icon="invoice" /></div>
  <div v-else-if="slug === 'ranked-list'" class="w-full max-w-sm"><RankedList /></div>
  <DataTable v-else-if="slug === 'data-table'" />
  <div v-else-if="slug === 'empty-state'" class="w-full max-w-md">
    <EmptyState title="No invoices yet" description="Create your first invoice and it will show up here with its payment status.">
      <template #action><Button><template #leading><Icon name="plus" :size="16" /></template>New invoice</Button></template>
    </EmptyState>
  </div>
  <SidebarNav v-else-if="slug === 'sidebar-nav'" />
</template>
