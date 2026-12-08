// Tray Camera health (vigil, Charts) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { CctvOff, Database, Dots, Plug, WifiOff } from "ingotui-icons/react/stroke-rounded";

export function TrayCameraHealth() {
  return (
    <div style={{ width: "333px", height: "850px", borderRadius: "12px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #efefef", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "4px", top: "4px", width: "325px", height: "33px", display: "flex", flexDirection: "row", padding: "6px 12px 0px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#1e1e1e", letterSpacing: "-0.02em" }}>Camera health</p>
        <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "6px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Dots size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#383838", display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: "4px", top: "39px", width: "325px", height: "807px", borderRadius: "10px", background: "#ffffff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "14px", top: "14px", width: "195px", height: "31px", display: "flex", flexDirection: "row", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "65px", lineHeight: "31px", fontFamily: "'Geist'", fontSize: "24px", fontWeight: 500, color: "#000000" }}>97.2%</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "125px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#989898" }}>Camera availability</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "54px", width: "297px", height: "34px" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "284.86px", height: "34px", borderRadius: "7px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "282.86px", height: "32px", borderRadius: "6px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "288.86px", top: "0px", width: "8.14px", height: "34px", borderRadius: "7px", background: "#edbb3e" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "6.14px", height: "32px", borderRadius: "6px", background: "rgba(255, 203, 75, 0.8)", boxShadow: "inset 0px 1px 0px 0px #ffdc85, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "102px", width: "297px", height: "18px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "10px", height: "10px", flexShrink: 0, borderRadius: "2px", background: "#744af7", boxShadow: "inset 0 0 0 0.4px #d6d6d6, 0px 4px 4px 0px rgba(0, 0, 0, 0.05), inset 0px 4px 4px 0px rgba(255, 255, 255, 0.29)" }} />
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#747474" }}>Online</p>
          <p style={{ width: "60px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#747474" }}>140</p>
          <p style={{ width: "50px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#747474" }}>97.2%</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "126px", width: "297px", height: "18px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "10px", height: "10px", flexShrink: 0, borderRadius: "2px", background: "#ffcb4b", boxShadow: "inset 0 0 0 0.4px #d6d6d6, 0px 4px 4px 0px rgba(0, 0, 0, 0.05), inset 0px 4px 4px 0px rgba(255, 255, 255, 0.29)" }} />
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#747474" }}>Offline</p>
          <p style={{ width: "60px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#747474" }}>4</p>
          <p style={{ width: "50px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#747474" }}>2.8%</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "158px", width: "297px", height: "33px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #dddddd", display: "flex", flexDirection: "row", padding: "1px 13px 1px 13px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "174px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#4f4f51" }}>Check 4 offline cameras →</p>
        </div>
        <svg style={{ position: "absolute", left: "14px", top: "207px", width: "297px", height: "1px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="297" height="1" viewBox="0 0 297 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 0L297 0" fill="none" stroke="#dfdfdf" strokeWidth="1" strokeDasharray="2.5999999046325684 2.5999999046325684" strokeLinecap="butt"/></svg>
        <div style={{ position: "absolute", left: "14px", top: "222px", width: "297px", height: "18px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1e1e1e" }}>Offline now</p>
          <div style={{ height: "18px", flexShrink: 0, borderRadius: "6px", background: "rgba(251, 200, 72, 0.1)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "7px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#c7961c" }}>4</p>
          </div>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "252px", width: "297px", height: "44px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "7px", background: "linear-gradient(180deg, #8a8a90 0%, #d9d9de 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Plug size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "125px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>{"CAM-066 "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#4f4f51" }}>· Yard east</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>Harbor · power loss</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#c7961c" }}>2 h 14 m</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "298px", width: "297px", height: "44px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "7px", background: "linear-gradient(180deg, #8a8a90 0%, #d9d9de 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <WifiOff size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "109px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>{"CAM-069 "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#4f4f51" }}>· Gate 2</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "92px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>Harbor · network</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#c7961c" }}>38 m</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "344px", width: "297px", height: "44px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "7px", background: "linear-gradient(180deg, #8a8a90 0%, #d9d9de 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <WifiOff size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "98px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>{"CAM-099 "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#4f4f51" }}>· Roof</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "103px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>Eastgate · network</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#c7961c" }}>1 h 05 m</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "390px", width: "297px", height: "44px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "7px", background: "linear-gradient(180deg, #8a8a90 0%, #d9d9de 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <CctvOff size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "104px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>{"CAM-127 "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#4f4f51" }}>· Stair B</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "147px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>Westpark · lens tampered?</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#c7961c" }}>3 h 40 m</p>
        </div>
        <svg style={{ position: "absolute", left: "14px", top: "442px", width: "297px", height: "1px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="297" height="1" viewBox="0 0 297 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 0L297 0" fill="none" stroke="#dfdfdf" strokeWidth="1" strokeDasharray="2.5999999046325684 2.5999999046325684" strokeLinecap="butt"/></svg>
        <div style={{ position: "absolute", left: "14px", top: "457px", width: "297px", height: "18px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1e1e1e" }}>Bandwidth</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "87px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#4f4f51" }}>412 Mbps now</p>
        </div>
        <p style={{ position: "absolute", left: "14px", top: "479px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "257px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>Mbps per hour · last 24 h · peak at shift change</p>
        <div style={{ position: "absolute", left: "191px", top: "505px", width: "120px", height: "20px", borderRadius: "6px", background: "#202020", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#ffffff" }}>18:00 · 486 Mbps</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "531px", width: "297px", height: "92px" }}>
          <div style={{ position: "absolute", left: "0px", top: "46.95px", width: "10.46px", height: "45.05px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "43.05px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "12.46px", top: "51.49px", width: "10.46px", height: "40.51px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "38.51px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "24.92px", top: "54.9px", width: "10.46px", height: "37.1px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "35.1px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "37.38px", top: "56.41px", width: "10.46px", height: "35.59px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "33.59px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "49.83px", top: "57.74px", width: "10.46px", height: "34.26px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "32.26px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "62.29px", top: "55.65px", width: "10.46px", height: "36.35px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "34.35px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "74.75px", top: "49.22px", width: "10.46px", height: "42.78px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "40.78px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "87.21px", top: "38.24px", width: "10.46px", height: "53.76px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "51.76px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "99.67px", top: "28.21px", width: "10.46px", height: "63.79px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "61.79px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "112.13px", top: "22.34px", width: "10.46px", height: "69.66px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "67.66px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "124.58px", top: "25.37px", width: "10.46px", height: "66.63px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "64.63px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "137.04px", top: "27.45px", width: "10.46px", height: "64.55px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "62.55px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "149.5px", top: "22.72px", width: "10.46px", height: "69.28px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "67.28px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "161.96px", top: "25.93px", width: "10.46px", height: "66.07px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "64.07px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "174.42px", top: "29.34px", width: "10.46px", height: "62.66px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "60.66px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "186.88px", top: "24.23px", width: "10.46px", height: "67.77px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "65.77px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "199.33px", top: "18.36px", width: "10.46px", height: "73.64px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "71.64px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "211.79px", top: "10.98px", width: "10.46px", height: "81.02px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "79.02px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "224.25px", top: "3.6px", width: "10.46px", height: "88.4px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "86.4px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "236.71px", top: "0px", width: "10.46px", height: "92px", borderRadius: "2px", background: "#edbb3e" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "90px", borderRadius: "1px", background: "rgba(255, 203, 75, 0.8)", boxShadow: "inset 0px 1px 0px 0px #ffdc85, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "249.17px", top: "8.52px", width: "10.46px", height: "83.48px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "81.48px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "261.63px", top: "15.9px", width: "10.46px", height: "76.1px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "74.1px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "274.08px", top: "20.82px", width: "10.46px", height: "71.18px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "69.18px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "286.54px", top: "14.01px", width: "10.46px", height: "77.99px", borderRadius: "2px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "8.46px", height: "75.99px", borderRadius: "1px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "629px", width: "297px", height: "14px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>23:00</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "33px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>05:00</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>11:00</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>17:00</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>22:00</p>
        </div>
        <svg style={{ position: "absolute", left: "14px", top: "655px", width: "297px", height: "1px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="297" height="1" viewBox="0 0 297 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 0L297 0" fill="none" stroke="#dfdfdf" strokeWidth="1" strokeDasharray="2.5999999046325684 2.5999999046325684" strokeLinecap="butt"/></svg>
        <div style={{ position: "absolute", left: "14px", top: "670px", width: "297px", height: "18px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Database size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#747474", display: "block" }} />
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1e1e1e" }}>NVR storage</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "22px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#4f4f51" }}>68%</p>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "696px", width: "297px", height: "10px" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "297px", height: "10px", borderRadius: "4px", background: "#c9c9ce" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "295px", height: "8px", borderRadius: "3px", background: "rgba(220, 220, 224, 0.8)", boxShadow: "inset 0px 1px 0px 0px #eeeef1, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "201.96px", height: "10px", borderRadius: "4px", background: "#6742d5" }}>
            <div style={{ position: "absolute", left: "1px", top: "1px", width: "199.96px", height: "8px", borderRadius: "3px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
          </div>
        </div>
        <p style={{ position: "absolute", left: "14px", top: "714px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "215px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a2a2a2" }}>30-day retention · 21 days of headroom</p>
      </div>
    </div>
  );
}
