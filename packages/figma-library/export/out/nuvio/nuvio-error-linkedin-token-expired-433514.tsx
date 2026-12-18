// Error, LinkedIn token expired (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { AlertTriangle } from "ingotui-icons/react/stroke-rounded";

export function ErrorLinkedInTokenExpired() {
  return (
    <div style={{ width: "420px", height: "84px", borderRadius: "12px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "12px 14px 12px 14px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "10px", background: "rgba(224, 72, 62, 0.1)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <AlertTriangle size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#d23d33", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "149px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>LinkedIn token expired</p>
        <p style={{ width: "368px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#5c5b61", lineHeight: "1.4500000476837158" }}>LinkedIn returned 401 at step 4. The access token for Nuvio Marketing expired on 16 Dec; reconnect to post again.</p>
      </div>
    </div>
  );
}
