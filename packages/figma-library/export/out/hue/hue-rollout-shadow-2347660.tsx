// Rollout Shadow (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Eye } from "ingotui-icons/react/stroke-rounded";

export function RolloutShadow() {
  return (
    <div style={{ width: "188px", height: "95px", borderRadius: "12px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "column", padding: "13px 13px 13px 13px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "164px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(118, 118, 126, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Eye size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#76767e", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
        <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1.25px #c9c9c4", display: "flex", flexDirection: "row", padding: "1.25px 1.25px 1.25px 1.25px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Shadow</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "149px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Mirror traffic, no user impact</p>
    </div>
  );
}
