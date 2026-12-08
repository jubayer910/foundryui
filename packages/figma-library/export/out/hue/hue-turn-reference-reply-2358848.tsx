// Turn Reference reply (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Robot } from "ingotui-icons/react/stroke-rounded";

export function TurnReferenceReply() {
  return (
    <div style={{ width: "520px", height: "56px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "13px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Robot size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#20b65a", display: "block" }} />
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "92px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Reference reply</p>
        <p style={{ width: "484px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>I'm sorry about that. Refunds over $500 need a manager's approval, so I've requested it now — you'll get a confirmation within 2 hours.</p>
      </div>
    </div>
  );
}
