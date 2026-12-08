// Button Danger (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Trash } from "ingotui-icons/react/stroke-rounded";

export function ButtonDanger() {
  return (
    <div style={{ width: "94px", height: "32px", borderRadius: "10px", background: "linear-gradient(90deg, #e86a5f 0%, #d83f3c 100%)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 14px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "44px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#ffffff" }}>Delete</p>
    </div>
  );
}
