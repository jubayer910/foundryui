// Button (vigil, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { FileDownload as FileDownloadSolid } from "ingotui-icons/react/solid";

export function Button() {
  return (
    <div style={{ width: "122px", height: "34px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "8px 8px 8px 8px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
      <FileDownloadSolid size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
      <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "84px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#6c6c6c" }}>Export report</p>
    </div>
  );
}
