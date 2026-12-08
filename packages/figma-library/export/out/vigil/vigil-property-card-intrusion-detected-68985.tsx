// Property Card, Intrusion detected (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, Geist. Icons: Ingot Icons.
import { MapPin } from "ingotui-icons/react/stroke-rounded";

export function PropertyCardIntrusionDetected() {
  return (
    <div style={{ width: "300px", height: "340px", borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #efefef", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "1px", top: "42px", width: "298px", height: "284px" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "298px", height: "222px", borderRadius: "6px", background: "#cfcfcf", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "-71px", top: "-85px", width: "441px", height: "433px", background: "url('https://ingotui.com/library-img/bd09ae50b5d67ac1e101b132bc44e29f0f4bfb3d.png') center / cover no-repeat" }} />
        </div>
        <div style={{ position: "absolute", left: "15px", top: "238px", width: "268px", height: "46px", display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "159px", lineHeight: "22px", fontFamily: "'Inter'", fontSize: "18px", fontWeight: 500, color: "#d92d20" }}>Intrusion detected</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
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
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "176px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#757575" }}>Harbor Logistics • Loading bay</p>
          </div>
        </div>
      </div>
      <svg style={{ position: "absolute", left: "-27px", top: "-10px", width: "353.5px", height: "41px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 0px 0.5px rgba(0, 0, 0, 0.25))" }} xmlns="http://www.w3.org/2000/svg" width="353.5" height="41" viewBox="0 0 353.5 41" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M265.017 18 L344.5 18 C349.471 18 353.5 13.9706 353.5 9 C353.5 4.02944 349.471 0 344.5 0 L9 0 C4.02944 0 0 4.02944 0 9 C0 13.9706 4.02944 18 9 18 L90.083 18 C93.4624 18 96.6131 19.7068 98.4591 22.5373 L107.541 36.4627 C109.387 39.2933 112.538 41 115.917 41 L239.483 41 C242.917 41 246.111 39.2379 247.942 36.333 L256.558 22.667 C258.389 19.762 261.583 18 265.017 18 Z" fill="#f8e5b4"/></svg>
      <p style={{ position: "absolute", left: "118px", top: "9px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "65px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ba9a4e" }}>CAM-052</p>
    </div>
  );
}
