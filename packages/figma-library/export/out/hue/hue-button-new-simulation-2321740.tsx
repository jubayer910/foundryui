// Button New simulation (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { ChevronDown } from "ingotui-icons/react/stroke-rounded";

export function ButtonNewSimulation() {
  return (
    <div style={{ width: "171px", height: "32px", borderRadius: "10px", background: "linear-gradient(90deg, #80d849 0%, #2aba58 100%)", overflow: "hidden", display: "flex", flexDirection: "row", padding: "10px 12px 10px 16px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "104px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#ffffff" }}>New simulation</p>
      <div style={{ width: "1px", height: "16px", flexShrink: 0, background: "rgba(255, 255, 255, 0.25)" }} />
      <ChevronDown size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#ffffff", display: "block" }} />
    </div>
  );
}
