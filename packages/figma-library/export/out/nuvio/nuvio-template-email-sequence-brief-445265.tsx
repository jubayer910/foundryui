// Template Email sequence brief (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Mail } from "ingotui-icons/react/stroke-rounded";

export function TemplateEmailSequenceBrief() {
  return (
    <div style={{ width: "176px", height: "178px", borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <Mail size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
          <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
          <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
          <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "128px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Email sequence brief</p>
        <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Segments, cadence, subject lines</p>
      </div>
    </div>
  );
}
