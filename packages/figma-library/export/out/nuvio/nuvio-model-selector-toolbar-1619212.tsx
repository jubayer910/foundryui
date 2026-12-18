// Model selector, Toolbar (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Bolt, ChevronDown, Sparkles } from "ingotui-icons/react/stroke-rounded";

export function ModelSelectorToolbar() {
  return (
    <div style={{ width: "536px", height: "30px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#f2f1ed", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Sparkles size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "64px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Nuvio Pro</p>
        <ChevronDown size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      </div>
      <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Bolt size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "118px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Thinking · Medium</p>
        <ChevronDown size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "116px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>~2 credits / message</p>
    </div>
  );
}
