// Tool rules (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono. Icons: Ingot Icons.
import { CancelCircle, CircleCheck } from "ingotui-icons/react/stroke-rounded";

export function ToolRules() {
  return (
    <div style={{ width: "520px", height: "26px", display: "flex", flexDirection: "row", flexWrap: "wrap", rowGap: "6px", columnGap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ height: "26px", flexShrink: 0, borderRadius: "8px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 10px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#15a150", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "126px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>check_refund_policy</p>
      </div>
      <div style={{ height: "26px", flexShrink: 0, borderRadius: "8px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 10px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#15a150", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>request_approval</p>
      </div>
      <div style={{ height: "26px", flexShrink: 0, borderRadius: "8px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 10px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <CancelCircle size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#dc4a47", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>issue_refund</p>
      </div>
    </div>
  );
}
