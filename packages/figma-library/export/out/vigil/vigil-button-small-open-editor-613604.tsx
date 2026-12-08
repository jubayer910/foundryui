// Button Small, Open editor (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Edit } from "ingotui-icons/react/stroke-rounded";

export function ButtonSmallOpenEditor() {
  return (
    <div style={{ width: "103px", height: "28px", borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 9px 1px 9px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Edit size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#6c6c6c" }}>Open editor</p>
    </div>
  );
}
