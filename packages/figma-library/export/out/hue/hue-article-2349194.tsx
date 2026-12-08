// Article (hue, Tables and lists) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, JetBrains Mono. Icons: Ingot Icons.
import { InfoCircle, Robot, User } from "ingotui-icons/react/stroke-rounded";

export function Article() {
  return (
    <div style={{ width: "568px", height: "716px", display: "flex", flexDirection: "column", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "171px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Docs  ›  Evaluations  ›  Judges</p>
      <p style={{ width: "568px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "24px", fontWeight: 600, color: "#161618", lineHeight: "1.25" }}>Calibrate LLM judges against human labels</p>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "22px", height: "22px", flexShrink: 0, borderRadius: "999px", background: "#f1edfd", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "11px", lineHeight: "10px", fontFamily: "'Inter'", fontSize: "8px", fontWeight: 600, color: "#6d4ee6" }}>ER</p>
        </div>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "59px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Elena Ruiz</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "193px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>· Updated Nov 24 · applies to SDK</p>
        <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>3.2.0</p>
        </div>
      </div>
      <p style={{ width: "568px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.5499999523162842" }}>An LLM judge is only useful if it agrees with the people who know what "good" looks like. Calibration compares each judge with a sample of human labels and tells you how far you can trust its scores before they gate a deploy.</p>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "177px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>1. Collect human labels</p>
      <p style={{ width: "568px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.5499999523162842" }}>Hue routes 5% of scored runs to the review queue. Two reviewers label each run on the same rubric the judges use (Support quality v3).</p>
      <div style={{ width: "568px", flexShrink: 0, borderRadius: "10px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "12px 14px 12px 14px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <InfoCircle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#15a150", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#27851d", lineHeight: "1.5" }}>You need at least 200 labelled runs per criterion. support-agent has 214 from support-golden-v5, so you can calibrate today.</p>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "134px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>2. Run calibration</p>
      <div style={{ width: "568px", flexShrink: 0, borderRadius: "10px", background: "#fafaf9", boxShadow: "inset 0 0 0 1px #ebebeb", display: "flex", flexDirection: "column", padding: "11px 13px 11px 13px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "152px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>hue.judges.calibrate(</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "166px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>{"    \"tool-correctness\","}</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "375px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>{"    labels=\"support-golden-v5\",   # 214 human labels"}</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>)</p>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "139px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>3. Read the report</p>
      <div style={{ width: "568px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "568px", height: "36px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "220px", height: "36px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "35px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Judge</p>
          </div>
          <div style={{ width: "140px", height: "36px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Agreement</p>
          </div>
          <div style={{ width: "70px", height: "36px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "35px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Kappa</p>
          </div>
          <div style={{ width: "138px", height: "36px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 0px 0px 24px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Status</p>
          </div>
        </div>
        <div style={{ width: "568px", height: "46px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "220px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Robot size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#161618", display: "block" }} />
              </div>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "155px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>claude-sonnet-4.5 judge</p>
              </div>
            </div>
          </div>
          <div style={{ width: "140px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "70px", height: "10px", flexShrink: 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "28px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>93%</p>
            </div>
          </div>
          <div style={{ width: "70px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "28px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>0.86</p>
          </div>
          <div style={{ width: "138px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 0px 0px 24px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#15a150"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>Calibrated</p>
            </div>
          </div>
        </div>
        <div style={{ width: "568px", height: "46px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "220px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Robot size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#161618", display: "block" }} />
              </div>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "82px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>gpt-4.1 judge</p>
              </div>
            </div>
          </div>
          <div style={{ width: "140px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "70px", height: "10px", flexShrink: 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
                <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
                <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "28px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>89%</p>
            </div>
          </div>
          <div style={{ width: "70px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "28px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>0.79</p>
          </div>
          <div style={{ width: "138px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 0px 0px 24px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#15a150"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>Calibrated</p>
            </div>
          </div>
        </div>
        <div style={{ width: "568px", height: "46px", flexShrink: 0, boxShadow: "inset 0 0 0 0px #ebebeb", display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "220px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <User size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#161618", display: "block" }} />
              </div>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "152px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Human sample (n = 214)</p>
              </div>
            </div>
          </div>
          <div style={{ width: "140px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "59px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#76767e" }}>reference</p>
          </div>
          <div style={{ width: "70px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>—</p>
          </div>
          <div style={{ width: "138px", height: "45px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 0px 0px 24px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#a3a3a8"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "49px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Baseline</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
