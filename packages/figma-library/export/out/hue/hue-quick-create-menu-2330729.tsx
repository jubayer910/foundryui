// Quick create menu (hue, Menus) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { Checklist, FileUpload, GitCompare, PlayerPlay, Robot, UserPlus, World } from "ingotui-icons/react/stroke-rounded";

export function QuickCreateMenu() {
  return (
    <div style={{ width: "300px", height: "401px", borderRadius: "12px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3, 0px 8px 24px -6px rgba(13, 13, 18, 0.08), 0px 2px 6px 0px rgba(13, 13, 18, 0.06)", display: "flex", flexDirection: "column", padding: "6px 6px 6px 6px", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", padding: "8px 9px 6px 9px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Create</p>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", background: "#f4f4f2", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <PlayerPlay size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#20b65a", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "67px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Simulation</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "164px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Agent × world × scenario set</p>
        </div>
        <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>⌘N</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "rgba(47, 123, 245, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <World size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#2f7bf5", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "37px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>World</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "158px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Personas, tools and policies</p>
        </div>
        <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "11px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>W</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "rgba(124, 92, 240, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <FileUpload size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#7c5cf0", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "49px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Dataset</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "176px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Upload CSV / JSONL examples</p>
        </div>
        <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>D</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "rgba(20, 163, 163, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Checklist size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#14a3a3", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "64px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Scorecard</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "145px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Rubric criteria and judges</p>
        </div>
        <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>S</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "8px 9px 8px 9px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "rgba(240, 138, 60, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <GitCompare size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#f08a3c", display: "block" }} />
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "115px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Model comparison</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "150px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Up to 5 models on one set</p>
        </div>
        <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #ededed", display: "flex", flexDirection: "row", padding: "1px 8px 1px 8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 500, color: "#555555" }}>C</p>
        </div>
      </div>
      <div style={{ width: "290px", flexShrink: 0, display: "flex", flexDirection: "column", padding: "4px 0px 4px 0px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", height: "1px", flexShrink: 0, background: "#ebebeb" }} />
      </div>
      <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <svg style={{ width: "16px", height: "16px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 2.667 4.666)" d="M0.5 0 C0.5 -0.276142 0.276142 -0.5 0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 L0 0 L0.5 0 Z M-0.5 9.33333 C-0.5 9.60948 -0.276142 9.83333 0 9.83333 C0.276142 9.83333 0.5 9.60948 0.5 9.33333 L0 9.33333 L-0.5 9.33333 Z M0 0 L-0.5 0 L-0.5 9.33333 L0 9.33333 L0.5 9.33333 L0.5 0 L0 0 Z" fill="#4b4b52"/><path transform="matrix(1 0 0 1 2.667 1.988)" d="M5.2 0.611441 L5.43068 0.167829 L5.42898 0.166954 L5.2 0.611441 Z M0.4 0.811441 L0.67735 1.22747 C0.686738 1.22121 0.695912 1.21463 0.704855 1.20775 L0.4 0.811441 Z M0 7.81144 L-0.5 7.81144 C-0.5 8.01801 -0.37297 8.20331 -0.180298 8.2778 C0.0123732 8.35229 0.231017 8.30063 0.36997 8.14778 L0 7.81144 Z M5.2 7.27811 L5.43396 6.83618 L5.42816 6.8332 L5.2 7.27811 Z M10.4 7.47811 L10.1764 7.03089 L10.4 7.47811 Z M10.6 7.27811 L10.2464 6.92455 C10.1527 7.01832 10.1 7.1455 10.1 7.27811 L10.6 7.27811 Z M10.5333 1.01144 L10.1798 1.36499 C10.2178 1.40299 10.2617 1.43462 10.3097 1.45865 L10.5333 1.01144 Z M9.46667 1.14477 L9.3582 0.656681 C9.3445 0.659726 9.33093 0.663347 9.31753 0.667534 L9.46667 1.14477 Z M5.2 0.611441 L5.42898 0.166954 C3.02831 -1.06976 1.08832 -0.348851 0.0951445 0.415129 L0.4 0.811441 L0.704855 1.20775 C1.44502 0.638399 2.97169 0.0259711 4.97102 1.05593 L5.2 0.611441 Z M0.4 0.811441 L0.12265 0.395416 C0.0173462 0.465618 -0.0836453 0.537979 -0.17022 0.624554 C-0.266754 0.721088 -0.329247 0.818567 -0.380547 0.921167 L0.0666666 1.14477 L0.51388 1.36838 C0.523097 1.34995 0.528034 1.34241 0.529846 1.3398 C0.531041 1.33807 0.532491 1.33606 0.536887 1.33166 C0.550312 1.31824 0.582654 1.2906 0.67735 1.22747 L0.4 0.811441 Z M0.0666666 1.14477 L-0.380547 0.921167 C-0.510978 1.18203 -0.5 1.44938 -0.5 1.67811 L0 1.67811 L0.5 1.67811 C0.5 1.53552 0.500561 1.46411 0.505852 1.41119 C0.508058 1.38913 0.51044 1.37872 0.511478 1.3748 C0.512237 1.37194 0.512723 1.3707 0.51388 1.36838 L0.0666666 1.14477 Z M0 1.67811 L-0.5 1.67811 L-0.5 7.81144 L0 7.81144 L0.5 7.81144 L0.5 1.67811 L0 1.67811 Z M0 7.81144 L0.36997 8.14778 C0.913807 7.54956 2.60895 6.51128 4.97184 7.72302 L5.2 7.27811 L5.42816 6.8332 C2.59105 5.37827 0.419527 6.60666 -0.36997 7.47511 L0 7.81144 Z M5.2 7.27811 L4.96606 7.72 C7.41161 9.01471 9.58683 8.44371 10.6236 7.92532 L10.4 7.47811 L10.1764 7.03089 C9.34651 7.44584 7.52172 7.94151 5.43394 6.83621 L5.2 7.27811 Z M10.4 7.47811 L10.6236 7.92532 C10.7138 7.88022 10.8167 7.81847 10.9036 7.73166 C10.9914 7.64383 11.1 7.49082 11.1 7.27811 L10.6 7.27811 L10.1 7.27811 C10.1 7.13206 10.1753 7.04572 10.1964 7.02456 C10.2166 7.00441 10.2195 7.00933 10.1764 7.03089 L10.4 7.47811 Z M10.6 7.27811 L10.9536 7.63166 C11.0662 7.51899 11.1274 7.38826 11.1515 7.24364 C11.1684 7.14267 11.1667 7.02534 11.1667 6.94477 L10.6667 6.94477 L10.1667 6.94477 C10.1667 6.99721 10.1666 7.03068 10.1658 7.05716 C10.1651 7.08398 10.1638 7.0871 10.1651 7.07924 C10.167 7.06811 10.1732 7.0387 10.1913 7.00242 C10.2101 6.96495 10.2321 6.93886 10.2464 6.92455 L10.6 7.27811 Z M10.6667 6.94477 L11.1667 6.94477 L11.1667 1.94477 L10.6667 1.94477 L10.1667 1.94477 L10.1667 6.94477 L10.6667 6.94477 Z M10.6667 1.94477 L11.1667 1.94477 C11.1667 1.65868 11.1674 1.40745 11.1469 1.22289 C11.1366 1.1295 11.1173 1.01442 11.07 0.904064 C11.0183 0.783473 10.9234 0.647452 10.7569 0.564227 L10.5333 1.01144 L10.3097 1.45865 C10.2099 1.40876 10.165 1.33108 10.1508 1.29798 C10.1411 1.27513 10.1468 1.27671 10.1531 1.33332 C10.1659 1.44876 10.1667 1.63087 10.1667 1.94477 L10.6667 1.94477 Z M10.5333 1.01144 L10.8869 0.657888 C10.7402 0.511193 10.5626 0.467822 10.4298 0.458501 C10.3046 0.449717 10.1806 0.46805 10.0814 0.486938 C9.97804 0.506634 9.86223 0.535177 9.74745 0.563618 C9.62844 0.593107 9.5012 0.624903 9.3582 0.656681 L9.46667 1.14477 L9.57513 1.63287 C9.73213 1.59798 9.87156 1.56311 9.98797 1.53426 C10.1086 1.50437 10.197 1.48291 10.2686 1.46928 C10.3444 1.45483 10.3662 1.4565 10.3598 1.45605 C10.3457 1.45506 10.2598 1.44502 10.1798 1.36499 L10.5333 1.01144 Z M9.46667 1.14477 L9.31753 0.667534 C8.37926 0.960745 6.98232 0.974688 5.43068 0.167833 L5.2 0.611441 L4.96932 1.05505 C6.75101 1.98153 8.42074 1.99547 9.6158 1.62201 L9.46667 1.14477 Z" fill="#4b4b52"/></svg>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Gate rule</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "69px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Regressions</p>
      </div>
      <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Robot size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Connect agent</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "55px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>SDK / API</p>
      </div>
      <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <UserPlus size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Invite teammate</p>
      </div>
    </div>
  );
}
