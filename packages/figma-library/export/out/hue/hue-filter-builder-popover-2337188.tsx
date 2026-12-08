// Filter builder popover (hue, Popovers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, JetBrains Mono. Icons: Ingot Icons.
import { AdjustmentsHorizontal, AlertTriangle, Bookmark, ChevronDown, Plus, Robot, Terminal, Timer, Trash, X } from "ingotui-icons/react/stroke-rounded";

export function FilterBuilderPopover() {
  return (
    <div style={{ width: "540px", height: "461px", borderRadius: "12px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3, 0px 8px 24px -6px rgba(13, 13, 18, 0.08), 0px 2px 6px 0px rgba(13, 13, 18, 0.06)", overflow: "hidden", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", padding: "14px 16px 10px 16px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Filter traces</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Match</p>
        <div style={{ flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "3px 2px 3px 2px", gap: "2px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ height: "22px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.1)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>All</p>
          </div>
          <div style={{ height: "22px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "23px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>Any</p>
          </div>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 16px 4px 16px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "508px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "46px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "33px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>Where</p>
          </div>
          <div style={{ width: "128px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Robot size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>agent</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ width: "92px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>is</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 5px 1px 5px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "84px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>support-agent</p>
              <X size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#76767e", display: "block" }} />
            </div>
          </div>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          </div>
        </div>
        <div style={{ width: "508px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "46px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>and</p>
          </div>
          <div style={{ width: "128px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Timer size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>duration</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ width: "92px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>{">"}</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>5s</p>
          </div>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          </div>
        </div>
        <div style={{ width: "508px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "46px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>and</p>
          </div>
          <div style={{ width: "128px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <AlertTriangle size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>status</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ width: "92px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>is any of</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 5px 1px 5px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#dc4a47"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Error</p>
              <X size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#76767e", display: "block" }} />
            </div>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#dc4a47"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>Timeout</p>
              <X size={10} strokeWidth={1.51} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#76767e", display: "block" }} />
            </div>
          </div>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          </div>
        </div>
        <div style={{ width: "508px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "46px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>and</p>
          </div>
          <div style={{ width: "128px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Terminal size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>tool.name</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ width: "92px", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>contains</p>
            <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "30px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #20b65a, 0px 0px 0px 3px rgba(32, 182, 90, 0.16)", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>refund</p>
            <div style={{ width: "1px", height: "14px", flexShrink: 0, background: "#161618" }} />
          </div>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Trash size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          </div>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "2px 16px 8px 300px", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "224px", flexShrink: 0, borderRadius: "10px", background: "#fafaf9", boxShadow: "inset 0 0 0 1px #ebebeb", display: "flex", flexDirection: "column", padding: "5px 5px 5px 5px", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", height: "30px", flexShrink: 0, borderRadius: "8px", background: "#f4f4f2", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>create_refund</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>1,184 spans</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "30px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>get_refund_policy</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>962 spans</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "30px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>refund_status</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>214 spans</p>
          </div>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 16px 12px 10px", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ height: "30px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Plus size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "87px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#4b4b52" }}>Add condition</p>
        </div>
        <div style={{ height: "30px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Plus size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#4b4b52" }}>Add group</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, boxShadow: "inset 0 1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "11px 16px 10px 16px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Bookmark size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Saved</p>
        <div style={{ height: "27px", flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "75px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Slow refunds</p>
        </div>
        <div style={{ height: "27px", flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "99px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>PagerDuty errors</p>
        </div>
        <div style={{ height: "27px", flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "76px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>{"Judge < 0.80"}</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, background: "#fafaf9", boxShadow: "inset 0 1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "13px 16px 12px 16px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "150px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>38 traces</span>
            <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>{" match · last 24h"}</span>
          </p>
        </div>
        <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 13px 1px 13px", gap: "8px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#161618" }}>Clear</p>
        </div>
        <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(90deg, #80d849 0%, #2aba58 100%)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <AdjustmentsHorizontal size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "83px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#ffffff" }}>Apply filters</p>
        </div>
      </div>
    </div>
  );
}
