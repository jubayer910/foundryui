// Drop zone (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Upload } from "ingotui-icons/react/stroke-rounded";

export function DropZone() {
  return (
    <div style={{ width: "240px", height: "166px", borderRadius: "10px", outline: "1px dashed #d6d6dc", outlineOffset: "-1px", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
      <Upload size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#a2a2a2", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "144px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#747474" }}>Drop clips or snapshots</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "132px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>or pick from Evidence →</p>
    </div>
  );
}
