// Actions (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Inter. Icons: Ingot Icons.
import { Camera, CctvCamera } from "ingotui-icons/react/stroke-rounded";

export function Actions() {
  return (
    <div style={{ width: "282px", height: "34px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flex: "1 1 0", minWidth: 0, height: "34px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 11px 1px 9px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Camera size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "62px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#6c6c6c" }}>Snapshot</p>
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, height: "34px", flexShrink: 0, borderRadius: "11px", background: "#6742d5", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(119, 76, 255, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff", display: "flex", flexDirection: "row", padding: "0px 10px 0px 8px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <CctvCamera size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Open live</p>
        </div>
      </div>
    </div>
  );
}
