// Weekly report (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Download, File } from "ingotui-icons/react/stroke-rounded";

export function WeeklyReport() {
  return (
    <div style={{ width: "235px", height: "139px", borderRadius: "14px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", overflow: "hidden", display: "flex", flexDirection: "column", padding: "15px 15px 15px 15px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "#161618", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <File size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#ffffff", display: "block" }} />
        </div>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "127px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Weekly eval report</p>
      </div>
      <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Your Nov 24–30 report for support-agent is ready to share.</p>
      <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", background: "#efefed", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 8px 8px 8px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Download size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "85px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Download PDF</p>
      </div>
    </div>
  );
}
