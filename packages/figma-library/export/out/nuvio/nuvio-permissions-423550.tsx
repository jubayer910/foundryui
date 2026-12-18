// Permissions (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Check, X } from "ingotui-icons/react/stroke-rounded";

export function Permissions() {
  return (
    <div style={{ width: "480px", height: "172px", borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "16px 16px 16px 16px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "123px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#171717" }}>Nuvio will be able to</p>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#171717", display: "block" }} />
        <p style={{ width: "440px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#5c5b61", lineHeight: "1.399999976158142" }}>Publish videos and Spark Ads you approve</p>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#171717", display: "block" }} />
        <p style={{ width: "440px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#5c5b61", lineHeight: "1.399999976158142" }}>Read video views, CTR and ad spend</p>
      </div>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#171717", display: "block" }} />
        <p style={{ width: "440px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#5c5b61", lineHeight: "1.399999976158142" }}>Read audience insights for planning</p>
      </div>
      <div style={{ alignSelf: "stretch", height: "1px", flexShrink: 0, background: "#ebebeb", boxShadow: "0px 1px 0px 0px #ffffff" }} />
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <X size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#e0483e", display: "block" }} />
        <p style={{ width: "440px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#5c5b61", lineHeight: "1.399999976158142" }}>Never posts without an approval in Nuvio</p>
      </div>
    </div>
  );
}
