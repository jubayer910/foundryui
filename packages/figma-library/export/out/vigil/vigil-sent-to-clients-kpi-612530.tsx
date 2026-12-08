// Sent to clients KPI (vigil, KPI and stats) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { DotsVertical, Send } from "ingotui-icons/react/stroke-rounded";

export function SentToClientsKPI() {
  return (
    <div style={{ width: "316px", height: "155px", borderRadius: "12px", background: "#fafafa", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.09)", position: "relative" }}>
      <div style={{ position: "absolute", left: "0px", top: "0px", width: "316px", height: "109px", borderRadius: "14px", background: "#fefefe", boxShadow: "inset 0 0 0 1px #ededed" }}>
        <div style={{ position: "absolute", left: "14px", top: "14px", width: "194px", height: "78px", display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "44px", height: "44px", flexShrink: 0, borderRadius: "9px", background: "radial-gradient(50% 50% at 50% 50%, #56b2ee 85%, #bfe2f9 90%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "31px", height: "31px", flexShrink: 0, borderRadius: "6px", background: "#ffffff", boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.06)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Send size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#56b2ee", display: "block" }} />
            </div>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "19px", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#222222" }}>19</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "96px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#7d818c" }}>Sent to clients</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "138px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#222222", lineHeight: "1.5" }}>This month · 4 clients</p>
          </div>
        </div>
        <div style={{ position: "absolute", left: "276px", top: "14px", width: "26px", height: "26px", borderRadius: "6px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #56b2ee", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <DotsVertical size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#56b2ee", display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: "14px", top: "125px", width: "288px", height: "16px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#6fc099" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "55px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#737373" }}>16 Signed</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#56b2ee" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#737373" }}>3 Awaiting</p>
        </div>
      </div>
    </div>
  );
}
