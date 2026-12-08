// Ask Hue AI (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Sparkles } from "ingotui-icons/react/stroke-rounded";

export function AskHueAI() {
  return (
    <div style={{ width: "548px", height: "44px", borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Sparkles size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#20b65a", display: "block" }} />
      </div>
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#15a150" }}>
        <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#15a150" }}>{"Ask Hue AI: "}</span>
        <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>how do I calibrate judges against human labels?</span>
      </p>
      <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>Tab</p>
      </div>
    </div>
  );
}
