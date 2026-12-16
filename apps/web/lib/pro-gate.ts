/**
 * "Get Pro" popup (owner, 2026-12-16): a Pro-only button opens the Lifetime offer in place instead of sending
 * people to /pricing. components/site/lifetime-popup.tsx listens for this event; when the offer can't show
 * (Lifetime closed, prices not loaded yet) it falls back to /pricing.
 */
export const PRO_GATE_EVENT = "ingot-pro-gate";
/** Sentinel for copy flows that collect a redirect in `nav.to`: open the popup instead of navigating. */
export const PRO_GATE = "#get-pro";

export function openProGate(name?: string) {
  window.dispatchEvent(new CustomEvent(PRO_GATE_EVENT, { detail: { name } }));
}
