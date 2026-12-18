// Prompt input, Empty (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { ChevronDown, ChevronUp, Microphone, Paperclip, Plus, Sparkles, World } from "ingotui-icons/react/stroke-rounded";

export function PromptInputEmpty() {
  return (
    <div style={{ width: "536px", height: "116px", borderRadius: "20px", background: "#fafafa", boxShadow: "0px 1px 1px 0px rgba(0, 0, 0, 0.12)", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "3px", top: "3px", width: "530px", height: "64px", borderRadius: "17px", background: "#ffffff", overflow: "hidden", display: "flex", flexDirection: "column", padding: "14px 14px 14px 14px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "197px", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 400, color: "#9d9d9d" }}>What are we creating today?</p>
      </div>
      <div style={{ position: "absolute", left: "10px", top: "72px", width: "516px", height: "40px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "inset 0 0 0 1px rgba(232, 232, 232, 0.85)", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Plus size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
        </div>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "inset 0 0 0 1px rgba(232, 232, 232, 0.85)", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Paperclip size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
        </div>
        <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <World size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "43px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Search</p>
        </div>
        <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Sparkles size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "59px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Nuvio Pro</p>
          <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "inset 0 0 0 1px rgba(232, 232, 232, 0.85)", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Microphone size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
        </div>
        <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "100px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <ChevronUp size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, height: "18px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "0px" }}></p>
        </div>
      </div>
    </div>
  );
}
