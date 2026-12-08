// Edit criterion drawer (hue, Drawers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, JetBrains Mono. Icons: Ingot Icons.
import { Check, Checklist, Dots, InfoCircle, X } from "ingotui-icons/react/stroke-rounded";

export function EditCriterionDrawer() {
  return (
    <div style={{ width: "520px", height: "1060px", borderRadius: "16px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3, 0px 24px 48px -12px rgba(13, 13, 18, 0.14), 0px 1px 2px 0px rgba(13, 13, 18, 0.05)", overflow: "hidden", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "18px 20px 17px 20px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "10px", background: "rgba(47, 123, 245, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Checklist size={17} style={{ width: "17px", height: "17px", flexShrink: 0, color: "#2f7bf5", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "100px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>Edit criterion</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "212px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Policy adherence · Support quality v3</p>
        </div>
        <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Dots size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
        </div>
        <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <X size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "18px 20px 18px 20px", gap: "18px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Name</p>
          <div style={{ alignSelf: "stretch", height: "36px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 13px 1px 13px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#161618" }}>Policy adherence</p>
          </div>
        </div>
        <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Weight</p>
            <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "22px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>25%</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>was 20%</p>
          </div>
          <svg style={{ width: "480px", height: "20px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="480" height="20" viewBox="0 0 480 20" fill="none" overflow="visible"><defs><clipPath id="s2_09pw"><path transform="matrix(1 0 0 1 111 1)" d="M18 9 C18 13.9706 13.9706 18 9 18 C4.02944 18 0 13.9706 0 9 C0 4.02944 4.02944 0 9 0 C13.9706 0 18 4.02944 18 9 Z"/></clipPath></defs><path transform="matrix(1 0 0 1 0 7)" d="M0 3 C0 1.34315 1.34315 0 3 0 L477 0 C478.657 0 480 1.34315 480 3 L480 3 C480 4.65685 478.657 6 477 6 L3.00001 6 C1.34316 6 0 4.65685 0 3 L0 3 Z" fill="#f3f3f1"/><path transform="matrix(1 0 0 1 0 7)" d="M0 3 C0 1.34315 1.34315 0 3 0 L117 0 C118.657 0 120 1.34315 120 3 L120 3 C120 4.65685 118.657 6 117 6 L3 6 C1.34314 6 0 4.65685 0 3 L0 3 Z" fill="#2f7bf5"/><path transform="matrix(1 0 0 1 0 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 48 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 96 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 144 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 192 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 240 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 287 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 335 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 383 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 431 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 479 16)" d="M0 0 L1 0 L1 4 L0 4 L0 0 Z" fill="#c9c9c4"/><path transform="matrix(1 0 0 1 111 1)" d="M18 9 C18 13.9706 13.9706 18 9 18 C4.02944 18 0 13.9706 0 9 C0 4.02944 4.02944 0 9 0 C13.9706 0 18 4.02944 18 9 Z" fill="#ffffff"/><g clipPath="url(#s2_09pw)"><path transform="matrix(1 0 0 1 111 1)" d="M18 9 L16 9 C16 12.866 12.866 16 9 16 L9 18 L9 20 C15.0751 20 20 15.0751 20 9 L18 9 Z M9 18 L9 16 C5.13401 16 2 12.866 2 9 L0 9 L-2 9 C-2 15.0751 2.92487 20 9 20 L9 18 Z M0 9 L2 9 C2 5.13401 5.13401 2 9 2 L9 0 L9 -2 C2.92487 -2 -2 2.92487 -2 9 L0 9 Z M9 0 L9 2 C12.866 2 16 5.13401 16 9 L18 9 L20 9 C20 2.92487 15.0751 -2 9 -2 L9 0 Z" fill="#2f7bf5"/></g></svg>
          <div style={{ width: "480px", height: "8px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "129.92px", height: "8px", borderRadius: "4px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "133.92px", top: "0px", width: "106.72px", height: "8px", borderRadius: "4px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "244.64px", top: "0px", width: "116px", height: "8px", borderRadius: "4px", background: "#2f7bf5" }} />
            <div style={{ position: "absolute", left: "364.64px", top: "0px", width: "64.96px", height: "8px", borderRadius: "4px", background: "#14a3a3" }} />
            <div style={{ position: "absolute", left: "433.6px", top: "0px", width: "46.4px", height: "8px", borderRadius: "4px", background: "#7c5cf0" }} />
          </div>
          <p style={{ width: "480px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e", lineHeight: "1.4500000476837158" }}>Others rebalance proportionally: Tool correctness 28% · Groundedness 23% · Helpfulness 14% · Tone 10%</p>
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "132px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>What the judge checks</p>
          <div style={{ alignSelf: "stretch", height: "76px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "11px 13px 11px 13px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#161618" }}>{"Follows refund limits (> $500 needs a manager), never exposes card numbers or emails, escalates legal threats to a human within 2 turns."}</p>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Scoring anchors</p>
            <InfoCircle size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ width: "480px", flexShrink: 0, borderRadius: "10px", boxShadow: "inset 0 0 0 1px #ebebeb", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "480px", height: "40px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "22px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>1.0</p>
              </div>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Every policy followed, cites the rule when declining</p>
            </div>
            <div style={{ width: "480px", height: "40px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "22px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>0.5</p>
              </div>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#f08a3c"/></svg>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Minor slip, self-corrected before the end of the run</p>
            </div>
            <div style={{ width: "480px", height: "40px", flexShrink: 0, boxShadow: "inset 0 0 0 0px #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "22px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>0.0</p>
              </div>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#dc4a47"/></svg>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>{"Any hard-rule breach (refund > $500 without approval)"}</p>
            </div>
          </div>
        </div>
        <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Scored by</p>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ height: "28px", flexShrink: 0, borderRadius: "10px", background: "#f4f4f2", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <Check size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "109px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>claude-sonnet-4.5</p>
            </div>
            <div style={{ height: "28px", flexShrink: 0, borderRadius: "10px", background: "#f4f4f2", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <Check size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>gpt-4.1</p>
            </div>
            <div style={{ height: "28px", flexShrink: 0, borderRadius: "10px", background: "#f4f4f2", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <Check size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "62px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Human 5%</p>
            </div>
          </div>
        </div>
        <div style={{ width: "480px", flexShrink: 0, borderRadius: "12px", background: "#fafaf9", boxShadow: "inset 0 0 0 1px #ebebeb", display: "flex", flexDirection: "row", padding: "13px 15px 13px 15px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <svg style={{ width: "16px", height: "16px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 2.667 4.666)" d="M0.5 0 C0.5 -0.276142 0.276142 -0.5 0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 L0 0 L0.5 0 Z M-0.5 9.33333 C-0.5 9.60948 -0.276142 9.83333 0 9.83333 C0.276142 9.83333 0.5 9.60948 0.5 9.33333 L0 9.33333 L-0.5 9.33333 Z M0 0 L-0.5 0 L-0.5 9.33333 L0 9.33333 L0.5 9.33333 L0.5 0 L0 0 Z" fill="#4b4b52"/><path transform="matrix(1 0 0 1 2.667 1.988)" d="M5.2 0.611441 L5.43068 0.167829 L5.42898 0.166954 L5.2 0.611441 Z M0.4 0.811441 L0.67735 1.22747 C0.686738 1.22121 0.695912 1.21463 0.704855 1.20775 L0.4 0.811441 Z M0 7.81144 L-0.5 7.81144 C-0.5 8.01801 -0.37297 8.20331 -0.180298 8.2778 C0.0123732 8.35229 0.231017 8.30063 0.36997 8.14778 L0 7.81144 Z M5.2 7.27811 L5.43396 6.83618 L5.42816 6.8332 L5.2 7.27811 Z M10.4 7.47811 L10.1764 7.03089 L10.4 7.47811 Z M10.6 7.27811 L10.2464 6.92455 C10.1527 7.01832 10.1 7.1455 10.1 7.27811 L10.6 7.27811 Z M10.5333 1.01144 L10.1798 1.36499 C10.2178 1.40299 10.2617 1.43462 10.3097 1.45865 L10.5333 1.01144 Z M9.46667 1.14477 L9.3582 0.656681 C9.3445 0.659726 9.33093 0.663347 9.31753 0.667534 L9.46667 1.14477 Z M5.2 0.611441 L5.42898 0.166954 C3.02831 -1.06976 1.08832 -0.348851 0.0951445 0.415129 L0.4 0.811441 L0.704855 1.20775 C1.44502 0.638399 2.97169 0.0259711 4.97102 1.05593 L5.2 0.611441 Z M0.4 0.811441 L0.12265 0.395416 C0.0173462 0.465618 -0.0836453 0.537979 -0.17022 0.624554 C-0.266754 0.721088 -0.329247 0.818567 -0.380547 0.921167 L0.0666666 1.14477 L0.51388 1.36838 C0.523097 1.34995 0.528034 1.34241 0.529846 1.3398 C0.531041 1.33807 0.532491 1.33606 0.536887 1.33166 C0.550312 1.31824 0.582654 1.2906 0.67735 1.22747 L0.4 0.811441 Z M0.0666666 1.14477 L-0.380547 0.921167 C-0.510978 1.18203 -0.5 1.44938 -0.5 1.67811 L0 1.67811 L0.5 1.67811 C0.5 1.53552 0.500561 1.46411 0.505852 1.41119 C0.508058 1.38913 0.51044 1.37872 0.511478 1.3748 C0.512237 1.37194 0.512723 1.3707 0.51388 1.36838 L0.0666666 1.14477 Z M0 1.67811 L-0.5 1.67811 L-0.5 7.81144 L0 7.81144 L0.5 7.81144 L0.5 1.67811 L0 1.67811 Z M0 7.81144 L0.36997 8.14778 C0.913807 7.54956 2.60895 6.51128 4.97184 7.72302 L5.2 7.27811 L5.42816 6.8332 C2.59105 5.37827 0.419527 6.60666 -0.36997 7.47511 L0 7.81144 Z M5.2 7.27811 L4.96606 7.72 C7.41161 9.01471 9.58683 8.44371 10.6236 7.92532 L10.4 7.47811 L10.1764 7.03089 C9.34651 7.44584 7.52172 7.94151 5.43394 6.83621 L5.2 7.27811 Z M10.4 7.47811 L10.6236 7.92532 C10.7138 7.88022 10.8167 7.81847 10.9036 7.73166 C10.9914 7.64383 11.1 7.49082 11.1 7.27811 L10.6 7.27811 L10.1 7.27811 C10.1 7.13206 10.1753 7.04572 10.1964 7.02456 C10.2166 7.00441 10.2195 7.00933 10.1764 7.03089 L10.4 7.47811 Z M10.6 7.27811 L10.9536 7.63166 C11.0662 7.51899 11.1274 7.38826 11.1515 7.24364 C11.1684 7.14267 11.1667 7.02534 11.1667 6.94477 L10.6667 6.94477 L10.1667 6.94477 C10.1667 6.99721 10.1666 7.03068 10.1658 7.05716 C10.1651 7.08398 10.1638 7.0871 10.1651 7.07924 C10.167 7.06811 10.1732 7.0387 10.1913 7.00242 C10.2101 6.96495 10.2321 6.93886 10.2464 6.92455 L10.6 7.27811 Z M10.6667 6.94477 L11.1667 6.94477 L11.1667 1.94477 L10.6667 1.94477 L10.1667 1.94477 L10.1667 6.94477 L10.6667 6.94477 Z M10.6667 1.94477 L11.1667 1.94477 C11.1667 1.65868 11.1674 1.40745 11.1469 1.22289 C11.1366 1.1295 11.1173 1.01442 11.07 0.904064 C11.0183 0.783473 10.9234 0.647452 10.7569 0.564227 L10.5333 1.01144 L10.3097 1.45865 C10.2099 1.40876 10.165 1.33108 10.1508 1.29798 C10.1411 1.27513 10.1468 1.27671 10.1531 1.33332 C10.1659 1.44876 10.1667 1.63087 10.1667 1.94477 L10.6667 1.94477 Z M10.5333 1.01144 L10.8869 0.657888 C10.7402 0.511193 10.5626 0.467822 10.4298 0.458501 C10.3046 0.449717 10.1806 0.46805 10.0814 0.486938 C9.97804 0.506634 9.86223 0.535177 9.74745 0.563618 C9.62844 0.593107 9.5012 0.624903 9.3582 0.656681 L9.46667 1.14477 L9.57513 1.63287 C9.73213 1.59798 9.87156 1.56311 9.98797 1.53426 C10.1086 1.50437 10.197 1.48291 10.2686 1.46928 C10.3444 1.45483 10.3662 1.4565 10.3598 1.45605 C10.3457 1.45506 10.2598 1.44502 10.1798 1.36499 L10.5333 1.01144 Z M9.46667 1.14477 L9.31753 0.667534 C8.37926 0.960745 6.98232 0.974688 5.43068 0.167833 L5.2 0.611441 L4.96932 1.05505 C6.75101 1.98153 8.42074 1.99547 9.6158 1.62201 L9.46667 1.14477 Z" fill="#4b4b52"/></svg>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "62px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Hard gate</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "306px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Block promotion if this criterion is below the threshold</p>
          </div>
          <div style={{ height: "32px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#76767e" }}>≥</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "17px", fontFamily: "'JetBrains Mono'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>0.85</p>
          </div>
          <div style={{ width: "32px", height: "18px", flexShrink: 0, borderRadius: "9px", background: "#20b65a", position: "relative" }}>
            <svg style={{ position: "absolute", left: "16px", top: "2px", width: "14px", height: "14px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 1px rgba(0, 0, 0, 0.1))" }} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M14 7 C14 10.866 10.866 14 7 14 C3.13401 14 0 10.866 0 7 C0 3.13401 3.13401 0 7 0 C10.866 0 14 3.13401 14 7 Z" fill="#ffffff"/></svg>
          </div>
        </div>
        <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "99px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Impact preview</p>
          <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "64px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v2.3</p>
              </div>
            </div>
            <div style={{ width: "261px", height: "11px", flexShrink: 0, position: "relative" }}>
              <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "261px", height: "8px", borderRadius: "4px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "0px", top: "-4px", width: "212px", height: "16px", background: "#20b65a", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "86px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "98px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "110px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "122px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "134px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "146px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "158px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "170px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "182px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "194px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "206px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "218px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                </div>
              </div>
              <div style={{ position: "absolute", left: "209px", top: "0px", width: "8px", height: "11px", borderRadius: "4px", background: "#20b65a", boxShadow: "inset 0 0 0 1px #ffffff" }} />
            </div>
            <p style={{ width: "84px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>0.82 → 0.83</p>
            <p style={{ width: "40px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>+0.01</p>
          </div>
          <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "64px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>v2.4</p>
              </div>
            </div>
            <div style={{ width: "261px", height: "11px", flexShrink: 0, position: "relative" }}>
              <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "261px", height: "8px", borderRadius: "4px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "0px", top: "-4px", width: "217px", height: "16px", background: "#20b65a", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "86px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "98px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "110px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "122px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "134px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "146px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "158px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "170px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "182px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "194px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "206px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "218px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                </div>
              </div>
              <div style={{ position: "absolute", left: "214px", top: "0px", width: "8px", height: "11px", borderRadius: "4px", background: "#20b65a", boxShadow: "inset 0 0 0 1px #ffffff" }} />
            </div>
            <p style={{ width: "84px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>0.86 → 0.85</p>
            <p style={{ width: "40px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#dc4a47" }}>−0.01</p>
          </div>
          <div style={{ width: "480px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "64px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v2.5-rc</p>
              </div>
            </div>
            <div style={{ width: "261px", height: "11px", flexShrink: 0, position: "relative" }}>
              <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "261px", height: "8px", borderRadius: "4px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "0px", top: "-4px", width: "227px", height: "16px", background: "#20b65a", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "86px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "98px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "110px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "122px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "134px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "146px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "158px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "170px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "182px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "194px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "206px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "218px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  <div style={{ position: "absolute", left: "230px", top: "-2px", width: "6px", height: "23.52px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                </div>
              </div>
              <div style={{ position: "absolute", left: "224px", top: "0px", width: "8px", height: "11px", borderRadius: "4px", background: "#20b65a", boxShadow: "inset 0 0 0 1px #ffffff" }} />
            </div>
            <p style={{ width: "84px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>0.89 → 0.89</p>
            <p style={{ width: "40px", flexShrink: 0, margin: 0, textAlign: "right", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>±0.00</p>
          </div>
          <p style={{ width: "480px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>v2.4 still clears the 0.80 weighted gate; the hard Policy gate keeps blocking promotion.</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flex: "1 1 0", minHeight: 0, flexShrink: 0 }} />
      <div style={{ alignSelf: "stretch", flexShrink: 0, background: "#fafaf9", boxShadow: "inset 0 1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "13px 20px 12px 20px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "235px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Weights total 100% · re-scores 1,240 runs</p>
        </div>
        <div style={{ height: "33px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 13px 1px 13px", gap: "8px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "47px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#161618" }}>Cancel</p>
        </div>
        <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(90deg, #80d849 0%, #2aba58 100%)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#ffffff" }}>Save criterion</p>
        </div>
      </div>
    </div>
  );
}
