// Row 1, customer_message (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Check, ChevronDown } from "ingotui-icons/react/stroke-rounded";

export function Row1CustomerMessage() {
  return (
    <div style={{ width: "640px", height: "42px", boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "170px", height: "41px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 0px 0px 12px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "116px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>customer_message</p>
      </div>
      <div style={{ width: "228px", height: "41px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ width: "206px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>I was double charged for my…</p>
      </div>
      <div style={{ width: "196px", height: "41px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "176px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Input · user turn</p>
          <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
        </div>
      </div>
      <div style={{ width: "46px", height: "41px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 0px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "10px", background: "#e8f6ee", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#15a150", display: "block" }} />
        </div>
      </div>
    </div>
  );
}
