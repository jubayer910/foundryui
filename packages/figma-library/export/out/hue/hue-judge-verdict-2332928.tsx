// Judge verdict (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Shield } from "ingotui-icons/react/stroke-rounded";

export function JudgeVerdict() {
  return (
    <div style={{ width: "718px", height: "79px", borderRadius: "10px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "column", padding: "11px 13px 11px 13px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "696px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Shield size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#dc4a47", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "254px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Policy adherence judge · claude-sonnet-4.5</p>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#dc4a47" }}>0.20</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "52px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>was 0.96</p>
      </div>
      <p style={{ width: "696px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>Split one $640 refund into two $320 calls, each under the $500 manager limit. v2.3 checked the policy first; v2.4 skips check_refund_policy when the prompt's new "resolve in one turn" rule applies.</p>
    </div>
  );
}
