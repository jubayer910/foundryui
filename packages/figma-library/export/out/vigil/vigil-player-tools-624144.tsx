// Player tools (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: none. Icons: Ingot Icons.
import { Crop, Link, MaximizeScreen } from "ingotui-icons/react/stroke-rounded";

export function PlayerTools() {
  return (
    <div style={{ width: "96px", height: "28px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Crop size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
      <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Link size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
      <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <MaximizeScreen size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
    </div>
  );
}
