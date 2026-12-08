// Zoom (vigil, Editors) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { Minus, Plus } from "ingotui-icons/react/stroke-rounded";

export function Zoom() {
  return (
    <div style={{ width: "184px", height: "79px", display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Zoom 2.4×</p>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "7px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Minus size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#686765", display: "block" }} />
        </div>
        <div style={{ width: "116px", height: "8px", flexShrink: 0, position: "relative" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "116px", height: "8px", borderRadius: "3.2px", background: "#c9c9ce" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "114px", height: "6px", borderRadius: "2.2px", background: "rgba(220, 220, 224, 0.8)", boxShadow: "inset 0px 1px 0px 0px #eeeef1, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "39.44px", height: "8px", borderRadius: "3.2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "37.44px", height: "6px", borderRadius: "2.2px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
        </div>
        <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "7px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Plus size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#686765", display: "block" }} />
        </div>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "144px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a2a2a2" }}>Pan 112° · Tilt −18°</p>
    </div>
  );
}
