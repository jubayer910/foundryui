// Price (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { CircleCheck } from "ingotui-icons/react/stroke-rounded";

export function Price() {
  return (
    <div style={{ width: "154px", height: "34px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "34px", fontFamily: "'Geist'", fontSize: "26px", fontWeight: 400, color: "#1c1b20", letterSpacing: "-0.02em" }}>$199</p>
      <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "53px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Save 19%</p>
      </div>
    </div>
  );
}
