// Detection row (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { Walking } from "ingotui-icons/react/stroke-rounded";

export function DetectionRow() {
  return (
    <div style={{ width: "322px", height: "50px", borderRadius: "8px", background: "#f4f4f5", boxShadow: "inset 0 0 0 1px #e8e8eb", display: "flex", flexDirection: "row", padding: "6px 6px 6px 6px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "52px", height: "38px", flexShrink: 0, borderRadius: "6px", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "52px", height: "38px", background: "url('https://ingotui.com/library-img/bd09ae50b5d67ac1e101b132bc44e29f0f4bfb3d.png') -75.92px -60.04px / 208px 152px no-repeat" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "115px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Person at cab door</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "139px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>{"22:36:04  "}</span>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#ffcb4b" }}>PERSON 0.91</span>
        </p>
      </div>
      <Walking size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
    </div>
  );
}
