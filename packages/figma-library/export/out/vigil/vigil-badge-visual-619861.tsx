// Badge visual (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { IdCardLanyard } from "ingotui-icons/react/stroke-rounded";

export function BadgeVisual() {
  return (
    <div style={{ width: "64px", height: "84px", borderRadius: "8px", background: "linear-gradient(180deg, #29cbfe 0%, #adebff 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "column", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
      <IdCardLanyard size={26} style={{ width: "26px", height: "26px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "16px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>HL</p>
    </div>
  );
}
