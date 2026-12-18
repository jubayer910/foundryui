// Error (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { AlertTriangle } from "ingotui-icons/react/stroke-rounded";

export function Error() {
  return (
    <div style={{ width: "420px", height: "116px", borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "14px 14px 14px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <AlertTriangle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#e0483e", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "149px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>LinkedIn token expired</p>
      </div>
      <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#5c5b61", lineHeight: "1.4500000476837158" }}>LinkedIn refused the 2 scheduled posts. The connection was last authorised 60 days ago and needs to be renewed.</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "238px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#5c5b61" }}>401 · invalid_token · step 4 of 5</p>
    </div>
  );
}
