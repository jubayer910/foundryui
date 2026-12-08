// View Switcher Container (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { MonitorPlay } from "ingotui-icons/react/stroke-rounded";

export function ViewSwitcherContainer() {
  return (
    <div style={{ width: "148px", height: "34px", borderRadius: "11px", background: "#6742d5", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ height: "32px", flexShrink: 0, opacity: 0.8, borderRadius: "10px", background: "#774cff", boxShadow: "inset 0px 1px 0px 0px #9562ff", display: "flex", flexDirection: "row", padding: "6px 6px 6px 6px", gap: "4px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <MonitorPlay size={18} strokeWidth={2} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "112px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#ffffff", lineHeight: "16px" }}>Open monitoring</p>
      </div>
    </div>
  );
}
