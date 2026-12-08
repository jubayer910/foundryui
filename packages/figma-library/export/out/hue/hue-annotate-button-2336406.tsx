// Annotate button (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Tag } from "ingotui-icons/react/stroke-rounded";

export function AnnotateButton() {
  return (
    <div style={{ width: "95px", height: "29px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Tag size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "53px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Annotate</p>
    </div>
  );
}
