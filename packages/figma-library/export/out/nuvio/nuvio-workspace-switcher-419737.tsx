// Workspace Switcher (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Circle as CircleSolid } from "ingotui-icons/react/solid";

export function WorkspaceSwitcher() {
  return (
    <div style={{ width: "224px", height: "55px", borderRadius: "12px", background: "#ffffff", boxShadow: "0px 1px 0px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)", overflow: "hidden", display: "flex", flexDirection: "row", padding: "10px 10px 10px 10px", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "199px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#c3c3c3", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "32px", height: "32px", flexShrink: 0, background: "url('https://ingotui.com/library-img/232efcbc3e38653b836fdc20a462210bf2f00cbb.png') center / cover no-repeat" }} />
          </div>
          <div style={{ flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "72px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 600, color: "#0f1115" }}>Daniel Kim</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "102px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#636b78" }}>Head of Marketing</p>
          </div>
        </div>
        <div style={{ position: "relative", flexShrink: 0, alignSelf: "flex-start", marginTop: "9.5px", width: "16px", height: "16px" }}>
          <CircleSolid size={16} style={{ position: "absolute", left: "16px", top: "0px", width: "16px", height: "16px", transform: "rotate(90deg)", transformOrigin: "top left", color: "#b3b3b3", display: "block", flexShrink: 0 }} />
        </div>
      </div>
    </div>
  );
}
