// Span POST refunds (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { AlertTriangle } from "ingotui-icons/react/stroke-rounded";

export function SpanPOSTRefunds() {
  return (
    <div style={{ width: "741px", height: "40px", position: "relative" }}>
      <div style={{ position: "absolute", left: "0px", top: "39px", width: "741px", height: "1px", background: "#f1f1ef" }} />
      <div style={{ position: "absolute", left: "32px", top: "5px", width: "208px", height: "30px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "22px", height: "22px", flexShrink: 0, borderRadius: "6px", background: "rgba(220, 74, 71, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <AlertTriangle size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#dc4a47", display: "block" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>POST /refunds</p>
          <p style={{ width: "178px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>503 · retrying</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "517.95px", top: "13px", width: "32.27px", height: "14px", borderRadius: "4px", background: "#dc4a47", overflow: "hidden" }} />
      <p style={{ position: "absolute", left: "556.21px", top: "12.5px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "33px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#dc4a47" }}>460ms</p>
    </div>
  );
}
