// Note (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { InfoCircle } from "ingotui-icons/react/stroke-rounded";

export function Note() {
  return (
    <div style={{ width: "248px", height: "42px", display: "flex", flexDirection: "row", padding: "6px 9px 4px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <InfoCircle size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#c7961c", display: "block" }} />
      <p style={{ width: "210px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a77a10" }}>Queued — sends when Sam Okafor signs off</p>
    </div>
  );
}
