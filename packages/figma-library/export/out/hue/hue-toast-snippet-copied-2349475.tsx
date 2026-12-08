// Toast Snippet copied (hue, Feedback) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { CircleCheck, X } from "ingotui-icons/react/stroke-rounded";

export function ToastSnippetCopied() {
  return (
    <div style={{ width: "392px", height: "59px", borderRadius: "12px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3, 0px 8px 24px -6px rgba(13, 13, 18, 0.08), 0px 2px 6px 0px rgba(13, 13, 18, 0.06)", display: "flex", flexDirection: "row", padding: "13px 13px 13px 15px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "9px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <CircleCheck size={15} style={{ width: "15px", height: "15px", flexShrink: 0, color: "#20b65a", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "95px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Snippet copied</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "127px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>
          <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>quickstart.py</span>
          <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>{" · 11 lines"}</span>
        </p>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "82px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618", textDecoration: "underline" }}>Open terminal</p>
      <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <X size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
      </div>
    </div>
  );
}
