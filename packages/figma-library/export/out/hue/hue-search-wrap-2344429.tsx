// Search wrap (hue, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter. Icons: Ingot Icons.
import { Search } from "ingotui-icons/react/stroke-rounded";

export function SearchWrap() {
  return (
    <div style={{ width: "328px", height: "42px", display: "flex", flexDirection: "row", padding: "4px 4px 6px 4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flex: "1 1 0", minWidth: 0, height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #20b65a, 0px 0px 0px 3px rgba(32, 182, 90, 0.16)", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Search size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 400, color: "#979797" }}>Search models…</p>
      </div>
    </div>
  );
}
