// Confirmation, Denied (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { AlertTriangle } from "ingotui-icons/react/stroke-rounded";

export function ConfirmationDenied() {
  return (
    <div style={{ width: "536px", height: "48px", borderRadius: "12px", background: "#ffffff", boxShadow: "0px 1px 0px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)", display: "flex", flexDirection: "row", padding: "12px 14px 12px 14px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <AlertTriangle size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0483e", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Denied</p>
      </div>
      <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#828282" }}>"Hold until the price is final" · Priya Shah</p>
    </div>
  );
}
