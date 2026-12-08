// Backtest (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { InfoCircle } from "ingotui-icons/react/stroke-rounded";

export function Backtest() {
  return (
    <div style={{ width: "578px", height: "38px", borderRadius: "10px", background: "#f3faf5", boxShadow: "inset 0 0 0 1px #cdebd8", display: "flex", flexDirection: "row", padding: "11px 13px 11px 13px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <InfoCircle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#15a150", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#15a150" }}>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#15a150" }}>{"Backtest: "}</span>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>would have blocked v2.4 on Nov 26 (R-118) · 1 of the last 12 deploys</span>
      </p>
    </div>
  );
}
