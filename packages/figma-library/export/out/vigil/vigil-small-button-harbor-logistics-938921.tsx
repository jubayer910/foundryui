// Small button, Harbor Logistics (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { ChevronDown, MapPin } from "ingotui-icons/react/stroke-rounded";

export function SmallButtonHarborLogistics() {
  return (
    <div style={{ width: "147px", height: "28px", borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 9px 1px 9px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <MapPin size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "93px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#6c6c6c" }}>Harbor Logistics</p>
      <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
    </div>
  );
}
