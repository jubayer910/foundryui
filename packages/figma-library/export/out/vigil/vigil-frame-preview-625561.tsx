// Frame preview (vigil, Editors) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist Mono. Icons: Ingot Icons.
import { PlayerPlay } from "ingotui-icons/react/stroke-rounded";

export function FramePreview() {
  return (
    <div style={{ width: "250px", height: "140px", borderRadius: "6px", background: "#111111", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "0px", top: "0px", width: "252px", height: "140px", background: "url('https://ingotui.com/library-img/01eafc235bba8c56a04b9bb08338b90720719c08.jpg') -304.95px -15.4px / 554.46px 308.03px no-repeat" }} />
      <div style={{ position: "absolute", left: "150px", top: "80px", width: "40px", height: "58px" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "40px", height: "58px", boxShadow: "inset 0 0 0 1.2px #ffcb4b" }} />
        <div style={{ position: "absolute", left: "-0.6px", top: "-12px", width: "59px", height: "12px", background: "#ffcb4b", display: "flex", flexDirection: "row", padding: "1px 3px 1px 3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "53px", lineHeight: "10px", fontFamily: "'Geist Mono'", fontSize: "8px", fontWeight: 500, color: "#ffffff" }}>PERSON 0.91</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "6px", top: "116px", width: "60px", height: "18px", borderRadius: "5px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "13px", fontFamily: "'Geist Mono'", fontSize: "10px", fontWeight: 500, color: "#ffffff" }}>18:42:10</p>
      </div>
      <div style={{ position: "absolute", left: "224px", top: "112px", width: "22px", height: "22px", borderRadius: "6px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <PlayerPlay size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
      </div>
    </div>
  );
}
