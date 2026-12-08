// Danger button, disabled (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { PoliceCar } from "ingotui-icons/react/stroke-rounded";

export function DangerButtonDisabled() {
  return (
    <div style={{ width: "103px", height: "34px", opacity: 0.45, borderRadius: "11px", background: "#d93a34", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(248, 78, 72, 0.9)", boxShadow: "inset 0px 1px 0px 0px #ff8a85", display: "flex", flexDirection: "row", padding: "0px 12px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <PoliceCar size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "57px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Escalate</p>
      </div>
    </div>
  );
}
