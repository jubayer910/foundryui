// Map select (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { ChevronDown } from "ingotui-icons/react/stroke-rounded";

export function MapSelect() {
  return (
    <div style={{ width: "176px", height: "30px", borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Input · user turn</p>
      <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
    </div>
  );
}
