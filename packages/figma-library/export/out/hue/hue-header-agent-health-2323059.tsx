// Header, AGENT HEALTH (hue, Headers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Robot } from "ingotui-icons/react/stroke-rounded";

export function HeaderAGENTHEALTH() {
  return (
    <div style={{ width: "376px", height: "26px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "6px 8px 4px 20px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Robot size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#141b34", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>AGENT HEALTH</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "73px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Uptime · 24h</p>
    </div>
  );
}
