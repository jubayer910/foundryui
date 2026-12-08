// Copy button (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Copy } from "ingotui-icons/react/stroke-rounded";

export function CopyButton() {
  return (
    <div style={{ width: "68px", height: "26px", borderRadius: "7px", background: "#2a2a2e", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <Copy size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e4e4e7", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "31px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#e4e4e7" }}>Copy</p>
    </div>
  );
}
