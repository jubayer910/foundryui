// Callout (hue, Feedback) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { InfoCircle } from "ingotui-icons/react/stroke-rounded";

export function Callout() {
  return (
    <div style={{ width: "568px", height: "64px", borderRadius: "10px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "12px 14px 12px 14px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <InfoCircle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#15a150", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#27851d", lineHeight: "1.5" }}>You need at least 200 labelled runs per criterion. support-agent has 214 from support-golden-v5, so you can calibrate today.</p>
    </div>
  );
}
