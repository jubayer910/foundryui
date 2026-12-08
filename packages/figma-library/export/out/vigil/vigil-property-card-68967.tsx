// Property Card (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, Geist. Icons: Ingot Icons.
import { MapPin } from "ingotui-icons/react/stroke-rounded";

export function PropertyCard() {
  return (
    <div style={{ width: "300px", height: "340px", borderRadius: "8px", background: "#ffffff", boxShadow: "0 0 0 1px #efefef", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "1px", top: "42px", width: "298px", height: "284px" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "298px", height: "222px", borderRadius: "6px", background: "#cfcfcf", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "-61px", top: "-18px", width: "460px", height: "259px", background: "url('https://ingotui.com/library-img/c341892aee5de83ff738776a5b80e354beeb886d.png') center / cover no-repeat" }} />
        </div>
        <div style={{ position: "absolute", left: "7px", top: "238px", width: "284px", height: "46px", display: "flex", flexDirection: "column", padding: "0px 8px 0px 8px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "130px", lineHeight: "22px", fontFamily: "'Inter'", fontSize: "18px", fontWeight: 500, color: "#383838" }}>Normal activity</p>
              <div style={{ width: "135.5px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "2.29px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6.11px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#04cfaf" }} />
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#08c9ab" }}>LIVE</p>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <MapPin size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#757575", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "147px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#757575" }}>Westpark Offices • Lobby</p>
            </div>
          </div>
        </div>
      </div>
      <svg style={{ position: "absolute", left: "-27px", top: "-10px", width: "353.5px", height: "41px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 0px 0.5px rgba(0, 0, 0, 0.25))" }} xmlns="http://www.w3.org/2000/svg" width="353.5" height="41" viewBox="0 0 353.5 41" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M265.017 18 L344.5 18 C349.471 18 353.5 13.9706 353.5 9 C353.5 4.02944 349.471 0 344.5 0 L9 0 C4.02944 0 0 4.02944 0 9 C0 13.9706 4.02944 18 9 18 L90.083 18 C93.4624 18 96.6131 19.7068 98.4591 22.5373 L107.541 36.4627 C109.387 39.2933 112.538 41 115.917 41 L239.483 41 C242.917 41 246.111 39.2379 247.942 36.333 L256.558 22.667 C258.389 19.762 261.583 18 265.017 18 Z" fill="#d2c8f1"/></svg>
      <p style={{ position: "absolute", left: "120px", top: "9px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "61px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#744af7" }}>CAM-014</p>
    </div>
  );
}
