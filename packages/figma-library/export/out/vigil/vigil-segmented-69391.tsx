// Segmented (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: none. Icons: Ingot Icons.
import { Moon, Sun } from "ingotui-icons/react/stroke-rounded";

export function Segmented() {
  return (
    <div style={{ width: "76px", height: "28px", borderRadius: "9px", background: "#f3f3f3", display: "flex", flexDirection: "row", padding: "3px 3px 3px 3px", gap: "2px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ height: "22px", flexShrink: 0, borderRadius: "7px", background: "#ffffff", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.1)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Sun size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#202020", display: "block" }} />
      </div>
      <div style={{ height: "22px", flexShrink: 0, borderRadius: "7px", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Moon size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#747474", display: "block" }} />
      </div>
    </div>
  );
}
