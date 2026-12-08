// Expiry note (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Clock } from "ingotui-icons/react/stroke-rounded";

export function ExpiryNote() {
  return (
    <div style={{ width: "292px", height: "32px", borderRadius: "8px", background: "#fafafa", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Clock size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#747474", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "169px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#747474" }}>Link expires Tue 15 Dec · 22:47</p>
    </div>
  );
}
