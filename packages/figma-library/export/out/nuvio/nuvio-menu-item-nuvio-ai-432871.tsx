// Menu item, Nuvio AI (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Check, Sparkles } from "ingotui-icons/react/stroke-rounded";

export function MenuItemNuvioAI() {
  return (
    <div style={{ width: "270px", height: "34px", borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#171717", boxShadow: "inset 0 0 0 1px #171717", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
      <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "8px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Sparkles size={11} strokeWidth={1.51} style={{ width: "11px", height: "11px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Nuvio AI</p>
    </div>
  );
}
