// Role card Editor (hue, Editors) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Pencil } from "ingotui-icons/react/stroke-rounded";

export function RoleCardEditor() {
  return (
    <div style={{ width: "168px", height: "117px", borderRadius: "12px", background: "#f6fbf7", boxShadow: "inset 0 0 0 1.5px #20b65a", display: "flex", flexDirection: "column", padding: "13.5px 13.5px 13.5px 13.5px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "144px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Pencil size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#20b65a", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
        <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 5px #20b65a", display: "flex", flexDirection: "row", padding: "5px 5px 5px 5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Editor</p>
      <p style={{ width: "144px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e", lineHeight: "1.399999976158142" }}>Run simulations, edit scorecards and datasets</p>
    </div>
  );
}
