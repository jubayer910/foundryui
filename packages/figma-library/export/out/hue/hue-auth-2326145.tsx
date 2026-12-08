// Auth (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Key, Shield } from "ingotui-icons/react/stroke-rounded";

export function Auth() {
  return (
    <div style={{ width: "558px", height: "82px", display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "85px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Authentication</p>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "276px", flexShrink: 0, borderRadius: "12px", background: "#f6fbf7", boxShadow: "inset 0 0 0 1.5px #20b65a", display: "flex", flexDirection: "row", padding: "13.5px 13.5px 13.5px 13.5px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Shield size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#20b65a", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>OAuth</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "142px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Sign in as a Zendesk admin</p>
          </div>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 5px #20b65a", display: "flex", flexDirection: "row", padding: "5px 5px 5px 5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
        </div>
        <div style={{ width: "276px", flexShrink: 0, borderRadius: "12px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "13px 13px 13px 13px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(75, 75, 82, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Key size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "61px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>API token</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "176px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Paste an agent email + token pair.</p>
          </div>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1.25px #c9c9c4", display: "flex", flexDirection: "row", padding: "1.25px 1.25px 1.25px 1.25px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
        </div>
      </div>
    </div>
  );
}
