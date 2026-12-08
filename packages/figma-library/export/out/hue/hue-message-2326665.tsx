// Message (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { ExternalLink } from "ingotui-icons/react/stroke-rounded";

export function Message() {
  return (
    <div style={{ width: "386px", height: "93px", display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Hue</p>
        <div style={{ height: "18px", flexShrink: 0, borderRadius: "6px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "24px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>APP</p>
        </div>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#a3a3a8" }}>14:02</p>
      </div>
      <p style={{ width: "380px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#d9822b", lineHeight: "1.4500000476837158" }}>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#d9822b", lineHeight: "1.4500000476837158" }}>{"Regression opened "}</span>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>· R-117 Escalates P2 as P1 · sre-triage-agent v0.8 → v0.9 dropped 0.83 → 0.69 · @Elena Ruiz</span>
      </p>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ height: "29px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <ExternalLink size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Open report</p>
        </div>
        <div style={{ height: "29px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "37px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Triage</p>
        </div>
      </div>
    </div>
  );
}
