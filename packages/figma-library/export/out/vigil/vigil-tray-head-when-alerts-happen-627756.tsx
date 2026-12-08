// Tray head, When alerts happen (vigil, Headers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Dots } from "ingotui-icons/react/stroke-rounded";

export function TrayHeadWhenAlertsHappen() {
  return (
    <div style={{ width: "512px", height: "33px", display: "flex", flexDirection: "row", padding: "6px 12px 0px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#1e1e1e", letterSpacing: "-0.02em" }}>When alerts happen</p>
      <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "6px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <Dots size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#383838", display: "block" }} />
      </div>
    </div>
  );
}
