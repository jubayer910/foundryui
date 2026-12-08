// Name (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Circle } from "ingotui-icons/react/stroke-rounded";

export function Name() {
  return (
    <div style={{ width: "144px", height: "38px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "38px", height: "38px", flexShrink: 0, borderRadius: "100px", background: "#ede7ff", boxShadow: "inset 0 0 0 3px #ffffff, 0px 0px 1px 0px #7148f0", overflow: "hidden", display: "flex", flexDirection: "column", padding: "16px 16px 16px 16px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Circle size={24} strokeWidth={2} style={{ width: "24px", height: "24px", flexShrink: 0, color: "#7148f0", display: "block" }} />
      </div>
      <div style={{ width: "96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "18px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#222222" }}>46</p>
        <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#737373", letterSpacing: "0.01em" }}>Handled</p>
      </div>
    </div>
  );
}
