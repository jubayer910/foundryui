// Retry (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Refresh } from "ingotui-icons/react/stroke-rounded";

export function Retry() {
  return (
    <div style={{ width: "114px", height: "26px", borderRadius: "7px", background: "rgba(255, 255, 255, 0.12)", boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Refresh size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "74px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>Retry stream</p>
    </div>
  );
}
