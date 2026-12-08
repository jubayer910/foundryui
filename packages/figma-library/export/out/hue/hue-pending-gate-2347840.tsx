// Pending gate (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { AlertTriangle } from "ingotui-icons/react/stroke-rounded";

export function PendingGate() {
  return (
    <div style={{ width: "580px", height: "42px", borderRadius: "10px", background: "#fdf1e6", display: "flex", flexDirection: "row", padding: "10px 12px 10px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <AlertTriangle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#d9822b", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>{"Human review sample 14 / 20 "}</span>
        <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>— needs approval from Elena Ruiz</span>
      </p>
      <div style={{ width: "22px", height: "22px", flexShrink: 0, borderRadius: "999px", background: "#f1edfd", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "11px", lineHeight: "10px", fontFamily: "'Inter'", fontSize: "8px", fontWeight: 600, color: "#6d4ee6" }}>ER</p>
      </div>
    </div>
  );
}
