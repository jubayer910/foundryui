// Condition tool.name (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { ChevronDown, Terminal, Trash } from "ingotui-icons/react/stroke-rounded";

export function ConditionToolName() {
  return (
    <div style={{ width: "508px", height: "30px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "46px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>and</p>
      </div>
      <div style={{ width: "128px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Terminal size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>tool.name</p>
        <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
      </div>
      <div style={{ width: "92px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>contains</p>
        <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #20b65a, 0px 0px 0px 3px rgba(32, 182, 90, 0.16)", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>refund</p>
        <div style={{ width: "1px", height: "14px", flexShrink: 0, background: "#161618" }} />
      </div>
      <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
      </div>
    </div>
  );
}
