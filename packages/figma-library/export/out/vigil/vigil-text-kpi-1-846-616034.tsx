// Text KPI, 1,846 (vigil, KPI and stats) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { ArrowUpRight } from "ingotui-icons/react/stroke-rounded";

export function TextKPI1846() {
  return (
    <div style={{ width: "156px", height: "75px", display: "flex", flexDirection: "column", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#222222" }}>1,846</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "131px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#7d818c" }}>Badge events today</p>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <ArrowUpRight size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#1fc16b", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "136px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1fc16b" }}>
          <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1fc16b" }}>{"+6% "}</span>
          <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#222222" }}>vs. last Tuesday</span>
        </p>
      </div>
    </div>
  );
}
