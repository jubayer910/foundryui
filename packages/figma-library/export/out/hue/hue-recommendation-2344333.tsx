// Recommendation (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Route } from "ingotui-icons/react/stroke-rounded";

export function Recommendation() {
  return (
    <div style={{ width: "594px", height: "51px", borderRadius: "10px", background: "#f3faf5", boxShadow: "inset 0 0 0 1px #cdebd8", display: "flex", flexDirection: "row", padding: "11px 13px 11px 13px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Route size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#15a150", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#15a150" }}>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#15a150" }}>{"Route Billing disputes to gpt-4.1: "}</span>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>+0.01 score, −10% cost vs sonnet</span>
      </p>
      <div style={{ height: "29px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "50px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Simulate</p>
      </div>
    </div>
  );
}
