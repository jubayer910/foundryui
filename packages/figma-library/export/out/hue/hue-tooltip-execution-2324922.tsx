// Tooltip Execution (hue, Popovers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, JetBrains Mono. Icons: Ingot Icons.
import { ChevronRight, Clock, Robot, Timer } from "ingotui-icons/react/stroke-rounded";

export function TooltipExecution() {
  return (
    <div style={{ width: "264px", height: "191px", borderRadius: "9px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d9d9d5, 0px 2px 6px 0px rgba(0, 0, 0, 0.1)", overflow: "hidden", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, background: "#dc4a47", display: "flex", flexDirection: "row", padding: "4px 8px 4px 8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "111px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#ffffff" }}>Failed · run_7f3a8c</p>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "4px 8px 6px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Robot size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "203px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>{"support-agent "}</span>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>v2.4 × Support desk</span>
          </p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Clock size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "224px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>{"Today 13:18 · "}</span>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>SIM-2481</span>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>{" · 41st of last 48"}</span>
          </p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Timer size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "192px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>2m 31s</span>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>{" · avg 1m 12s for this world"}</span>
          </p>
        </div>
        <svg style={{ width: "246px", height: "1px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible", marginBottom: "-1px" }} xmlns="http://www.w3.org/2000/svg" width="246" height="1" viewBox="0 0 246 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 0L246 0" fill="none" stroke="#e7e7e7" strokeWidth="1" strokeDasharray="3 3" strokeLinecap="butt"/></svg>
        <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", background: "#fcecec", display: "flex", flexDirection: "column", padding: "7px 9px 7px 9px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#dc4a47" }}>TimeoutError</p>
          <p style={{ width: "226px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.399999976158142" }}>lookup_order exceeded 30s · retried once, judges skipped</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "124px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618", textDecoration: "underline" }}>Open trace tr_9c2e17</p>
          <ChevronRight size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#161618", display: "block" }} />
        </div>
      </div>
    </div>
  );
}
