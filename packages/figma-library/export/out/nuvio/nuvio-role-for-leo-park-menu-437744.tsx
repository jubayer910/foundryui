// Role for Leo Park menu (nuvio, Menus) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Check, Eye, Pencil, Shield, Trash } from "ingotui-icons/react/stroke-rounded";

export function RoleForLeoParkMenu() {
  return (
    <div style={{ width: "270px", height: "188px", borderRadius: "12px", background: "#ffffff", boxShadow: "0px 1px 1px 0px rgba(0, 0, 0, 0.12), 0px 14px 30px -10px rgba(13, 13, 18, 0.08)", display: "flex", flexDirection: "column", padding: "5px 5px 5px 5px", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", padding: "8px 9px 4px 9px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "95px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a6a6a6" }}>Role for Leo Park</p>
      </div>
      <div style={{ width: "260px", height: "34px", flexShrink: 0, borderRadius: "8px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Shield size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Admin</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "101px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>Billing + members</p>
      </div>
      <div style={{ width: "260px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Pencil size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Editor</p>
        <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#171717", display: "block" }} />
      </div>
      <div style={{ width: "260px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Eye size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Viewer</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "56px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>Read only</p>
      </div>
      <div style={{ width: "260px", flexShrink: 0, display: "flex", flexDirection: "column", padding: "4px 0px 4px 0px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", height: "1px", flexShrink: 0, background: "#ebebeb" }} />
      </div>
      <div style={{ width: "260px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#e0483e", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#e0483e" }}>Remove from workspace</p>
      </div>
    </div>
  );
}
