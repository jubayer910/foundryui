// Notice (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { InfoCircle } from "ingotui-icons/react/stroke-rounded";

export function Notice() {
  return (
    <div style={{ width: "518px", height: "54px", borderRadius: "10px", background: "#eaf1fe", display: "flex", flexDirection: "row", padding: "10px 12px 10px 12px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <InfoCircle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#2f7bf5", display: "block" }} />
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>The secret is shown once after you create it. Store it in GitHub Actions secrets as HUE_API_KEY.</p>
    </div>
  );
}
