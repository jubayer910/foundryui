// Span llm.respond (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Brain } from "ingotui-icons/react/stroke-rounded";

export function SpanLlmRespond() {
  return (
    <div style={{ width: "741px", height: "40px", position: "relative" }}>
      <div style={{ position: "absolute", left: "0px", top: "39px", width: "741px", height: "1px", background: "#f1f1ef" }} />
      <div style={{ position: "absolute", left: "16px", top: "5px", width: "224px", height: "30px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "22px", height: "22px", flexShrink: 0, borderRadius: "6px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Brain size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#20b65a", display: "block" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>llm.respond</p>
          <p style={{ width: "194px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>claude-sonnet-4.5 · 1,666 tok</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "607.73px", top: "13px", width: "103.81px", height: "14px", borderRadius: "4px", background: "#20b65a", overflow: "hidden" }} />
      <p style={{ position: "absolute", left: "568.73px", top: "12.5px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "33px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#4b4b52" }}>1.48s</p>
    </div>
  );
}
