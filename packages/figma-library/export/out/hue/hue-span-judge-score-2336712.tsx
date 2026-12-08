// Span judge.score (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { BalanceScale } from "ingotui-icons/react/stroke-rounded";

export function SpanJudgeScore() {
  return (
    <div style={{ width: "741px", height: "40px", position: "relative" }}>
      <div style={{ position: "absolute", left: "16px", top: "5px", width: "224px", height: "30px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "22px", height: "22px", flexShrink: 0, borderRadius: "6px", background: "rgba(124, 92, 240, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <BalanceScale size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#7c5cf0", display: "block" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>judge.score</p>
          <p style={{ width: "194px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>async · 4 criteria</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "712.94px", top: "13px", width: "16.83px", height: "14px", borderRadius: "4px", background: "#7c5cf0", overflow: "hidden" }} />
      <p style={{ position: "absolute", left: "673.94px", top: "12.5px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "33px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#4b4b52" }}>240ms</p>
    </div>
  );
}
