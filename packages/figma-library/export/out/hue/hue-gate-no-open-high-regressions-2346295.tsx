// Gate No open high regressions (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, JetBrains Mono. Icons: Ingot Icons.
import { CircleCheck } from "ingotui-icons/react/stroke-rounded";

export function GateNoOpenHighRegressions() {
  return (
    <div style={{ width: "325px", height: "30px", boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <CircleCheck size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#15a150", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>No open high regressions</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>R-118 fixed</p>
    </div>
  );
}
