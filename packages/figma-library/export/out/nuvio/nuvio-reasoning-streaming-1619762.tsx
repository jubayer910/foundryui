// Reasoning, Streaming (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Bolt, ChevronUp } from "ingotui-icons/react/stroke-rounded";

export function ReasoningStreaming() {
  return (
    <div style={{ width: "536px", height: "144px", borderRadius: "14px", background: "#ffffff", boxShadow: "0px 1px 0px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)", display: "flex", flexDirection: "column", padding: "16px 16px 16px 16px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Bolt size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "65px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, background: "linear-gradient(90deg, #171717 0%, #c9c7c1 42%, #c9c7c1 62%, #171717 100%)", WebkitBackgroundClip: "text", color: "transparent" }}>Thinking…</p>
        <ChevronUp size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "2px", alignSelf: "stretch", flexShrink: 0, background: "#e8e8e8" }} />
        <p style={{ width: "490px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#828282", lineHeight: "1.600000023841858" }}>The brief targets 600 launch-week orders. Paid Social carries most of the budget ($14,500), so the plan should front-load Instagram and TikTok in week 1. Email nurture starts 24 Feb — that leaves 7 days for the teaser. I should check whether the 96 churn-risk contacts are excluded from paid audiences too…</p>
      </div>
    </div>
  );
}
