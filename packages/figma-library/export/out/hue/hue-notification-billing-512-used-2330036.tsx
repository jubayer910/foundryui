// Notification, Billing · $512 used (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Coins } from "ingotui-icons/react/stroke-rounded";

export function NotificationBilling512Used() {
  return (
    <div style={{ width: "380px", height: "74px", borderRadius: "10px", display: "flex", flexDirection: "row", padding: "10px 10px 10px 10px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "10px", background: "rgba(118, 118, 126, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Coins size={17} style={{ width: "17px", height: "17px", flexShrink: 0, color: "#76767e", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ width: "250px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618", lineHeight: "1.399999976158142" }}>
          <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618", lineHeight: "1.399999976158142" }}>Nov spend passed 80%</span>
          <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.399999976158142" }}>{" of the $600 budget"}</span>
        </p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "103px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Billing · $512 used</p>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-end", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Nov 29</p>
      </div>
    </div>
  );
}
