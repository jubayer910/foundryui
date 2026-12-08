// Action Hold open (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Door } from "ingotui-icons/react/stroke-rounded";

export function ActionHoldOpen() {
  return (
    <div style={{ width: "94.67px", height: "79px", borderRadius: "10px", background: "#f4f4f5", boxShadow: "inset 0 0 0 1px #e8e8eb", display: "flex", flexDirection: "column", padding: "11px 7px 11px 7px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Door size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#545359", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "62px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Hold open</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 400, color: "#a2a2a2" }}>Current</p>
    </div>
  );
}
