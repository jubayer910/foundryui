// Head, Runs this month (nuvio, Headers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { PlayerPlay, TrendingUp } from "ingotui-icons/react/stroke-rounded";

export function HeadRunsThisMonth() {
  return (
    <div style={{ width: "279px", height: "73px", display: "flex", flexDirection: "column", padding: "16px 18px 0px 18px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <PlayerPlay size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "98px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#9d9d9d" }}>Runs this month</p>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "34px", fontFamily: "'Geist'", fontSize: "26px", fontWeight: 400, color: "#1c1b20", letterSpacing: "-0.02em" }}>32</p>
        <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 7px 0px 5px", gap: "3px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <TrendingUp size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#2d2d2d" }}>+6 vs Nov</p>
        </div>
      </div>
    </div>
  );
}
