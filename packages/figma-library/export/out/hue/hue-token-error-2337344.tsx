// Token, Error (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { X } from "ingotui-icons/react/stroke-rounded";

export function TokenError() {
  return (
    <div style={{ width: "67px", height: "22px", borderRadius: "6px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#dc4a47"/></svg>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Error</p>
      <X size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#76767e", display: "block" }} />
    </div>
  );
}
