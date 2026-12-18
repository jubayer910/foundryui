// Reply field (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { AtSign, Send } from "ingotui-icons/react/stroke-rounded";

export function ReplyField() {
  return (
    <div style={{ width: "332px", height: "38px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #171717, 0px 0px 0px 3px rgba(0, 0, 0, 0.06)", display: "flex", flexDirection: "row", padding: "1px 5px 1px 11px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#171717" }}>Reply… @Leo Park</p>
      <AtSign size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#eeecea", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Send size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      </div>
    </div>
  );
}
