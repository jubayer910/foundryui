// Brief 1 (nuvio, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Clock } from "ingotui-icons/react/stroke-rounded";

export function Brief1() {
  return (
    <div style={{ width: "340px", height: "62px", borderRadius: "10px", background: "#f2f1ed", boxShadow: "inset 0 0 0 1px #e9e7e1", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
      <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Spring Launch — Creative Brief</p>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Clock size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0a325", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>In review</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "128px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Ava · Edited 25 min ago</p>
        </div>
      </div>
    </div>
  );
}
