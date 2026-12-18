// Item menu, Spring Launch (nuvio, Menus) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Check, Folder } from "ingotui-icons/react/stroke-rounded";

export function ItemMenuSpringLaunch() {
  return (
    <div style={{ width: "390px", height: "34px", borderRadius: "8px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Folder size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Spring Launch</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "90px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>Project · 7 items</p>
      <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#171717", display: "block" }} />
    </div>
  );
}
