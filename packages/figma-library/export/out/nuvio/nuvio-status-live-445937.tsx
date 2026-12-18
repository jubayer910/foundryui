// Status Live (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { CircleCheck } from "ingotui-icons/react/stroke-rounded";

export function StatusLive() {
  return (
    <div style={{ width: "67px", height: "24px", borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "26px", height: "24px", flexShrink: 0, background: "#f2f1ed", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <CircleCheck size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
      </div>
      <div style={{ height: "24px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 10px 0px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "23px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Live</p>
      </div>
    </div>
  );
}
