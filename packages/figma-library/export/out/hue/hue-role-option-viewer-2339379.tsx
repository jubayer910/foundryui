// Role option Viewer (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Check, Eye } from "ingotui-icons/react/stroke-rounded";

export function RoleOptionViewer() {
  return (
    <div style={{ width: "278px", height: "51px", borderRadius: "8px", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", padding: "1px 0px 0px 0px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <Eye size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "45px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Viewer</p>
        <p style={{ width: "210px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e", lineHeight: "1.399999976158142" }}>Read runs, traces and reports</p>
      </div>
      <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#15a150", display: "block" }} />
    </div>
  );
}
