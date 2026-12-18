// Slot generating (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Photo } from "ingotui-icons/react/stroke-rounded";

export function SlotGenerating() {
  return (
    <div style={{ width: "131px", height: "131px", borderRadius: "10px", background: "#f9f9f9", outline: "1px dashed #dcdad3", outlineOffset: "-1px", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
      <Photo size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#9d9d9d" }}>Generating…</p>
    </div>
  );
}
