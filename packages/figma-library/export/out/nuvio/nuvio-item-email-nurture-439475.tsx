// Item Email Nurture (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Calendar, Ellipsis, Mail, Megaphone } from "ingotui-icons/react/stroke-rounded";

export function ItemEmailNurture() {
  return (
    <div style={{ width: "352px", height: "132px", borderRadius: "12px", background: "#ffffff", boxShadow: "0px 1px 0px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)", display: "flex", flexDirection: "column", padding: "14px 14px 14px 14px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Megaphone size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "57px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#5c5b61" }}>Campaign</p>
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "22px", height: "22px", flexShrink: 0, borderRadius: "6px", background: "#ffffff", boxShadow: "0px 1px 1px 0px rgba(42, 42, 42, 0.08), 0px 3px 4px -1px rgba(42, 42, 42, 0.14), inset 0px -3px 3px 0px rgba(0, 0, 0, 0.1), inset 0px 3px 3px 0px rgba(255, 255, 255, 0.1), inset 0px 0px 0px 1px rgba(0, 0, 0, 0.2)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Mail size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#171717", display: "block" }} />
          </div>
        </div>
        <Ellipsis size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "90px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Email Nurture</p>
        <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>4-step sequence to 1,284 contacts · $2,500 · starts 24 Feb</p>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/e315784949efca620db678761bac77b9ff2a218a.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#5c5b61" }}>Noah Silva</p>
        </div>
        <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Calendar size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#4a6cf7", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "102px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Scheduled 24 Feb</p>
        </div>
      </div>
    </div>
  );
}
