// Header modal, Create gate rule (hue, Modals) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Shield, X } from "ingotui-icons/react/stroke-rounded";

export function HeaderModalCreateGateRule() {
  return (
    <div style={{ width: "618px", height: "76px", display: "flex", flexDirection: "row", padding: "20px 20px 16px 20px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "40px", height: "40px", flexShrink: 0, borderRadius: "10px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Shield size={19} style={{ width: "19px", height: "19px", flexShrink: 0, color: "#20b65a", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "125px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>Create gate rule</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "400px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#76767e" }}>Block a deploy when a new version regresses on these scenarios</p>
      </div>
      <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <X size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
      </div>
    </div>
  );
}
