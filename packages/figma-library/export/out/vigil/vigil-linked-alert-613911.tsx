// Linked alert (vigil, Feedback) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { AlertTriangle } from "ingotui-icons/react/stroke-rounded";

export function LinkedAlert() {
  return (
    <div style={{ width: "557px", height: "40px", borderRadius: "10px", background: "rgba(248, 78, 72, 0.06)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <AlertTriangle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#f84e48", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Linked: ALR-2290 tonight 22:36 · same loading bay, CAM-052</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "72px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#f84e48" }}>Open alert →</p>
    </div>
  );
}
