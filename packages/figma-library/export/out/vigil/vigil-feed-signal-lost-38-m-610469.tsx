// Feed, Signal lost 38 m (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { Refresh, WifiOff } from "ingotui-icons/react/stroke-rounded";

export function FeedSignalLost38M() {
  return (
    <div style={{ width: "298px", height: "149px", borderRadius: "6px", background: "#161618", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "53px", top: "19.5px", width: "192px", height: "110px", display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <WifiOff size={26} style={{ width: "26px", height: "26px", flexShrink: 0, color: "#ffffff", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Signal lost 38 m</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "192px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Network · last frame 22:09:14</p>
        <div style={{ width: "1px", height: "2px", flexShrink: 0 }} />
        <div style={{ height: "26px", flexShrink: 0, borderRadius: "7px", background: "rgba(255, 255, 255, 0.12)", boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Refresh size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "74px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>Retry stream</p>
        </div>
      </div>
    </div>
  );
}
