// Guide Write a scorecard (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Checklist, Clock } from "ingotui-icons/react/stroke-rounded";

export function GuideWriteAScorecard() {
  return (
    <div style={{ width: "263px", height: "139.5px", display: "flex", flexDirection: "column", padding: "18px 20px 18px 20px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(47, 123, 245, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Checklist size={15} style={{ width: "15px", height: "15px", flexShrink: 0, color: "#2f7bf5", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
        <Clock size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#a3a3a8", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "59px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>{" 6 min read"}</p>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "120px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Write a scorecard</p>
      <p style={{ width: "223px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.399999976158142" }}>Weighted criteria, rubrics and pass thresholds</p>
    </div>
  );
}
