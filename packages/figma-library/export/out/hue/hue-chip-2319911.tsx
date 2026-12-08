// Chip (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Plus } from "ingotui-icons/react/stroke-rounded";

export function Chip() {
  return (
    <div style={{ width: "71px", height: "28px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Plus size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Tone</p>
    </div>
  );
}
