// Button (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { ChartLine } from "ingotui-icons/react/stroke-rounded";

export function Button() {
  return (
    <div style={{ width: "163px", height: "34px", borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "8px 12px 8px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
      <ChartLine size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "117px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Audience Insights</p>
    </div>
  );
}
