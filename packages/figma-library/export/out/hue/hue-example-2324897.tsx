// Example (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Terminal } from "ingotui-icons/react/stroke-rounded";

export function Example() {
  return (
    <div style={{ width: "314px", height: "73px", borderRadius: "10px", background: "#fafaf9", boxShadow: "inset 0 0 0 1px #ebebeb", display: "flex", flexDirection: "column", padding: "10px 11px 10px 11px", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Terminal size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>tr_9c2e41</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>· SIM-2481 · 14:02</p>
      </div>
      <p style={{ width: "296px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.399999976158142" }}>Called issue_refund before verify_order — skipped the ownership check.</p>
    </div>
  );
}
