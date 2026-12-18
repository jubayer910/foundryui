// Checkpoint, Message, Assistant (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Sparkles } from "ingotui-icons/react/stroke-rounded";

export function CheckpointMessageAssistant() {
  return (
    <div style={{ width: "536px", height: "44px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "7px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Sparkles size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ width: "502px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#2d2d2d", lineHeight: "1.600000023841858" }}>Brief updated: objective, key message and the 4-step timeline are in. Budget stays at $24,000.</p>
      </div>
    </div>
  );
}
