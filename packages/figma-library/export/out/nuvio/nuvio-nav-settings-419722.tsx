// Nav Settings (nuvio, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Plug as PlugSolid } from "ingotui-icons/react/solid";

export function NavSettings() {
  return (
    <div style={{ width: "222px", height: "34px", borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <PlugSolid size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "80px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Integrations</p>
      </div>
    </div>
  );
}
