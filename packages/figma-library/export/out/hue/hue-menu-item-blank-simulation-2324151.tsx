// Menu item, Blank simulation (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { PlayerPlay } from "ingotui-icons/react/stroke-rounded";

export function MenuItemBlankSimulation() {
  return (
    <div style={{ width: "324px", height: "34px", borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <PlayerPlay size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Blank simulation</p>
      <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>⌘N</p>
      </div>
    </div>
  );
}
