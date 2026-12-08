// Item Soft (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Download } from "ingotui-icons/react/stroke-rounded";

export function ItemSoft() {
  return (
    <div style={{ width: "83px", height: "52px", display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "24px", lineHeight: "13px", fontFamily: "'JetBrains Mono'", fontSize: "10px", fontWeight: 500, color: "#76767e" }}>SOFT</p>
      <div style={{ height: "31px", flexShrink: 0, borderRadius: "10px", background: "#efefed", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Download size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "39px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Export</p>
      </div>
    </div>
  );
}
