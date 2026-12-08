// Tray Status (vigil, KPI and stats) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { CctvCamera } from "ingotui-icons/react/stroke-rounded";

export function TrayStatus() {
  return (
    <div style={{ width: "684px", height: "190px", borderRadius: "12px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #efefef", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "4px", top: "4px", width: "676px", height: "33px", display: "flex", flexDirection: "row", padding: "6px 12px 0px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#1e1e1e", letterSpacing: "-0.02em" }}>Status</p>
      </div>
      <div style={{ position: "absolute", left: "4px", top: "39px", width: "676px", height: "147px", borderRadius: "10px", background: "#ffffff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "14px", top: "14px", width: "416px", height: "26px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ height: "26px", flexShrink: 0, borderRadius: "6px", background: "rgba(248, 78, 72, 0.08)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "47px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#f84e48" }}>Critical</p>
          </div>
          <div style={{ height: "26px", flexShrink: 0, borderRadius: "6px", background: "rgba(113, 72, 240, 0.08)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "30px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#7148f0" }}>High</p>
          </div>
          <div style={{ height: "26px", flexShrink: 0, borderRadius: "6px", background: "rgba(251, 200, 72, 0.08)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "53px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#c7961c" }}>Medium</p>
          </div>
          <div style={{ height: "26px", flexShrink: 0, borderRadius: "6px", background: "rgba(86, 178, 238, 0.08)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "28px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#2f93d6" }}>Low</p>
          </div>
          <div style={{ height: "26px", flexShrink: 0, borderRadius: "6px", background: "rgba(31, 193, 107, 0.08)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "61px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#16a35a" }}>Resolved</p>
          </div>
          <div style={{ height: "18px", flexShrink: 0, borderRadius: "6px", background: "#744af7", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "7px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#ffffff" }}>6</p>
          </div>
          <div style={{ height: "18px", flexShrink: 0, borderRadius: "6px", background: "rgba(251, 200, 72, 0.1)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "7px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#c7961c" }}>2</p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#04cfaf" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#08c9ab" }}>LIVE</p>
          </div>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "60px", width: "482px", height: "32px", display: "flex", flexDirection: "row", gap: "14px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#6fc099" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#737373" }}>2 Armed</p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#56b2ee" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "71px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#737373" }}>2 Scheduled</p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "8px", height: "8px", flexShrink: 0, borderRadius: "100px", background: "#fbc848" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "49px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#737373" }}>4 Offline</p>
          </div>
          <div style={{ width: "25px", height: "25px", flexShrink: 0, borderRadius: "6px", background: "linear-gradient(180deg, #825bf9 0%, #cebeff 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "16px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>01</p>
          </div>
          <div style={{ width: "25px", height: "25px", flexShrink: 0, borderRadius: "6px", background: "linear-gradient(180deg, #29cbfe 0%, #adebff 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "19px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>02</p>
          </div>
          <div style={{ width: "25px", height: "25px", flexShrink: 0, borderRadius: "6px", background: "linear-gradient(180deg, #fc8826 0%, #ffd4af 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "19px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>03</p>
          </div>
          <div style={{ width: "25px", height: "25px", flexShrink: 0, borderRadius: "6px", background: "linear-gradient(180deg, #4a96fe 0%, #adcfff 100%)", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.08)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "19px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>04</p>
          </div>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "100px", background: "#ece6fe", boxShadow: "inset 0 0 0 3px #ffffff, 0px 0px 1px 0px #744af7", display: "flex", flexDirection: "row", padding: "3px 3px 3px 3px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <CctvCamera size={19} style={{ width: "19px", height: "19px", flexShrink: 0, color: "#744af7", display: "block" }} />
          </div>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "999px", background: "#ece6fe", boxShadow: "inset 0 0 0 1.5px #ffffff", display: "flex", flexDirection: "row", padding: "1.5px 1.5px 1.5px 1.5px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#744af7" }}>JL</p>
          </div>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "104px", width: "226px", height: "34px", borderRadius: "8px", background: "#1b1b1f", display: "flex", flexDirection: "row", padding: "8px 8px 8px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ height: "18px", flexShrink: 0, borderRadius: "5px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#f84e48"/></svg>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "120px", lineHeight: "13px", fontFamily: "'Geist Mono'", fontSize: "10px", fontWeight: 500, color: "#ffffff" }}>CAM-007 · North gate</p>
          </div>
          <div style={{ height: "18px", flexShrink: 0, borderRadius: "5px", background: "rgba(0, 0, 0, 0.45)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "13px", fontFamily: "'Geist Mono'", fontSize: "10px", fontWeight: 500, color: "#ffffff" }}>22:41:08</p>
          </div>
        </div>
      </div>
    </div>
  );
}
