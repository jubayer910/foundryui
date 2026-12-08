// Cell Two-factor (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Lock } from "ingotui-icons/react/stroke-rounded";

export function CellTwoFactor() {
  return (
    <div style={{ width: "233px", height: "140px", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "20px", top: "20px", width: "193px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Lock size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Two-factor</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "52px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>1 missing</p>
      </div>
      <div style={{ position: "absolute", left: "20px", top: "54px", width: "125px", height: "43px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "44px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>5 / 6</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>enabled</p>
        </div>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "125px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>
          <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>{"Sam Chen "}</span>
          <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>has no 2FA</span>
        </p>
      </div>
      <div style={{ position: "absolute", left: "20px", top: "110px", width: "92px", height: "12px" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "12px", height: "12px", borderRadius: "2px", background: "#20b65a" }} />
        <div style={{ position: "absolute", left: "16px", top: "0px", width: "12px", height: "12px", borderRadius: "2px", background: "#20b65a" }} />
        <div style={{ position: "absolute", left: "32px", top: "0px", width: "12px", height: "12px", borderRadius: "2px", background: "#20b65a" }} />
        <div style={{ position: "absolute", left: "48px", top: "0px", width: "12px", height: "12px", borderRadius: "2px", background: "#20b65a" }} />
        <div style={{ position: "absolute", left: "64px", top: "0px", width: "12px", height: "12px", borderRadius: "2px", background: "#f08a3c" }} />
        <div style={{ position: "absolute", left: "80px", top: "0px", width: "12px", height: "12px", borderRadius: "2px", background: "#20b65a" }} />
      </div>
    </div>
  );
}
