// Palette search (nuvio, Forms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Search } from "ingotui-icons/react/stroke-rounded";

export function PaletteSearch() {
  return (
    <div style={{ width: "600px", height: "56px", boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 18px 1px 18px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Search size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#171717", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "21px", fontFamily: "'Geist'", fontSize: "16px", fontWeight: 400, color: "#9d9d9d" }}>Type a command or search…</p>
      <div style={{ height: "22px", flexShrink: 0, borderRadius: "7px", background: "#fafafa", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#555555" }}>Esc</p>
      </div>
    </div>
  );
}
