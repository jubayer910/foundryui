// Text KPI, 3 h 12 m (vigil, KPI and stats) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { AnalyticsDown } from "ingotui-icons/react/stroke-rounded";

export function TextKPI3H12M() {
  return (
    <div style={{ width: "163px", height: "75px", display: "flex", flexDirection: "column", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#222222" }}>3 h 12 m</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "100px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#7d818c" }}>Avg time to file</p>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <AnalyticsDown size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#1fc16b", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "143px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1fc16b" }}>
          <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1fc16b" }}>{"48 m "}</span>
          <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#222222" }}>under 4 h target</span>
        </p>
      </div>
    </div>
  );
}
