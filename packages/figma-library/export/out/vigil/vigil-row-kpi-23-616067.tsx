// Row KPI, 23 (vigil, KPI and stats) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { AnalyticsDown, UserBlock } from "ingotui-icons/react/stroke-rounded";

export function RowKPI23() {
  return (
    <div style={{ width: "198px", height: "75px", display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "44px", height: "44px", flexShrink: 0, borderRadius: "9px", background: "radial-gradient(50% 50% at 50% 50%, #ffcb4b 85%, #ffebbb 90%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "31px", height: "31px", flexShrink: 0, borderRadius: "6px", background: "#ffffff", boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.06)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <UserBlock size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#ffcb4b", display: "block" }} />
        </div>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "23px", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#222222" }}>23</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#7d818c" }}>Denied</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <AnalyticsDown size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#1fc16b", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "122px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1fc16b" }}>
            <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1fc16b" }}>{"−12% "}</span>
            <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#222222" }}>vs. last week</span>
          </p>
        </div>
      </div>
    </div>
  );
}
