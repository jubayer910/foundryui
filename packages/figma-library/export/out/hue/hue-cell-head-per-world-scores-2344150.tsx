// Cell head, Per-world scores (hue, Headers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { World } from "ingotui-icons/react/stroke-rounded";

export function CellHeadPerWorldScores() {
  return (
    <div style={{ width: "594px", height: "29px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <World size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Per-world scores</p>
      <div style={{ flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "3px 2px 3px 2px", gap: "2px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ height: "23px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.1)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Score</p>
        </div>
        <div style={{ height: "23px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "57px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>Cost / run</p>
        </div>
      </div>
    </div>
  );
}
