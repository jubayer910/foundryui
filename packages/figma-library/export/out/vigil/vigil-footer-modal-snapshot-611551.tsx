// Footer modal, Snapshot (vigil, Modals) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Inter. Icons: Ingot Icons.
import { Camera, Download, ShieldAlert } from "ingotui-icons/react/stroke-rounded";

export function FooterModalSnapshot() {
  return (
    <div style={{ width: "1298px", height: "59px", background: "#fafafa", boxShadow: "inset 0 1px 0 0 #efefef", display: "flex", flexDirection: "row", padding: "13px 18px 12px 18px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <ShieldAlert size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#e3741a", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "261px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#747474" }}>Linked to ALR-2290 · awaiting review 11 min</p>
      </div>
      <div style={{ height: "34px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 11px 1px 9px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Camera size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "62px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#6c6c6c" }}>Snapshot</p>
      </div>
      <div style={{ height: "34px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 11px 1px 9px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Download size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "69px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#6c6c6c" }}>Export clip</p>
      </div>
      <div style={{ height: "34px", flexShrink: 0, borderRadius: "11px", background: "#6742d5", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(119, 76, 255, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff", display: "flex", flexDirection: "row", padding: "0px 10px 0px 8px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <ShieldAlert size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "143px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Open alert ALR-2290</p>
        </div>
      </div>
    </div>
  );
}
