// Button Pill, Stop generating (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { PlayerStop } from "ingotui-icons/react/stroke-rounded";

export function ButtonPillStopGenerating() {
  return (
    <div style={{ width: "192px", height: "34px", borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
      <PlayerStop size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Stop generating</p>
      <div style={{ height: "22px", flexShrink: 0, borderRadius: "7px", background: "#fafafa", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#555555" }}>Esc</p>
      </div>
    </div>
  );
}
