// Level row (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Building } from "ingotui-icons/react/stroke-rounded";

export function LevelRow() {
  return (
    <div style={{ width: "400px", height: "53px", boxShadow: "inset 0 1px 0 0 #ededed", display: "flex", flexDirection: "row", padding: "9px 0px 8px 0px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#e7f4fd", boxShadow: "inset 0 0 0 3px #ffffff, 0px 0px 1px 0px #56b2ee", display: "flex", flexDirection: "row", padding: "3px 3px 3px 3px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Building size={17} style={{ width: "17px", height: "17px", flexShrink: 0, color: "#56b2ee", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1f1f21" }}>Site staff</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "179px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>Harbor Logistics · 12 doors · 24/7</p>
        </div>
      </div>
    </div>
  );
}
