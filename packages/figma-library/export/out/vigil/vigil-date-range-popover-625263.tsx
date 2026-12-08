// Date range popover (vigil, Popovers) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono, Inter. Icons: Ingot Icons.
import { Check, ChevronLeft, ChevronRight, Clock, InfoCircle } from "ingotui-icons/react/stroke-rounded";

export function DateRangePopover() {
  return (
    <div style={{ width: "620px", height: "426px", borderRadius: "12px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #efefef, 0px 12px 28px -8px rgba(13, 13, 18, 0.1), 0px 1px 2px 0px rgba(0, 0, 0, 0.09)", overflow: "hidden", display: "flex", flexDirection: "column", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "190px", flexShrink: 0, display: "flex", flexDirection: "column", padding: "6px 6px 6px 6px", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", padding: "8px 9px 6px 9px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "86px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#989898", letterSpacing: "0.04em", textTransform: "uppercase" }}>Quick ranges</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1f1f21" }}>Today</p>
            <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#744af7", display: "block" }} />
          </div>
          <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#1f1f21" }}>Last 24 hours</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "31px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a2a2a2" }}>1,346</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#1f1f21" }}>Yesterday</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "28px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a2a2a2" }}>1,218</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", background: "#f4f4f5", boxShadow: "inset 0 0 0 1px #e8e8eb", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1f1f21" }}>Last 7 days</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a2a2a2" }}>8,903</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#1f1f21" }}>Last 30 days</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "39px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a2a2a2" }}>37,640</p>
          </div>
          <div style={{ alignSelf: "stretch", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#1f1f21" }}>Custom range…</p>
          </div>
        </div>
        <div style={{ width: "1px", alignSelf: "stretch", flexShrink: 0, background: "#ededed" }} />
        <div style={{ width: "429px", flexShrink: 0, display: "flex", flexDirection: "column", padding: "16px 16px 16px 16px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "397px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <ChevronLeft size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre-wrap", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 500, color: "#1e1e1e" }}>December 2026</p>
            <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <ChevronRight size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
          </div>
          <div style={{ width: "397px", height: "210px", flexShrink: 0, position: "relative" }}>
            <p style={{ position: "absolute", left: "19.86px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Mo</p>
            <p style={{ position: "absolute", left: "79.07px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Tu</p>
            <p style={{ position: "absolute", left: "133.29px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>We</p>
            <p style={{ position: "absolute", left: "192px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Th</p>
            <p style={{ position: "absolute", left: "249.71px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "11px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Fr</p>
            <p style={{ position: "absolute", left: "304.93px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Sa</p>
            <p style={{ position: "absolute", left: "361.64px", top: "0px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>Su</p>
            <div style={{ position: "absolute", left: "11.36px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#a2a2a2" }}>30</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.63)" }} />
            </div>
            <div style={{ position: "absolute", left: "68.07px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "5px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>1</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.67)" }} />
            </div>
            <div style={{ position: "absolute", left: "124.79px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>2</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.65)" }} />
            </div>
            <div style={{ position: "absolute", left: "181.5px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>3</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.71)" }} />
            </div>
            <div style={{ position: "absolute", left: "238.21px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>4</p>
              <div style={{ width: "12px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.75)" }} />
            </div>
            <div style={{ position: "absolute", left: "294.93px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>5</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.59)" }} />
            </div>
            <div style={{ position: "absolute", left: "351.64px", top: "22px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>6</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.55)" }} />
            </div>
            <div style={{ position: "absolute", left: "11.36px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "7px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#1f1f21" }}>7</p>
              <div style={{ width: "6px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(116, 74, 247, 0.69)" }} />
            </div>
            <div style={{ position: "absolute", left: "68.07px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", background: "#744af7", boxShadow: "inset 0px 1px 0px 0px #9562ff", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#ffffff" }}>8</p>
              <div style={{ width: "12px", height: "3px", flexShrink: 0, borderRadius: "2px", background: "rgba(255, 255, 255, 0.8)" }} />
            </div>
            <div style={{ position: "absolute", left: "124.79px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>9</p>
            </div>
            <div style={{ position: "absolute", left: "181.5px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>10</p>
            </div>
            <div style={{ position: "absolute", left: "238.21px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "10px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>11</p>
            </div>
            <div style={{ position: "absolute", left: "294.93px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>12</p>
            </div>
            <div style={{ position: "absolute", left: "351.64px", top: "60px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>13</p>
            </div>
            <div style={{ position: "absolute", left: "11.36px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>14</p>
            </div>
            <div style={{ position: "absolute", left: "68.07px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>15</p>
            </div>
            <div style={{ position: "absolute", left: "124.79px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>16</p>
            </div>
            <div style={{ position: "absolute", left: "181.5px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>17</p>
            </div>
            <div style={{ position: "absolute", left: "238.21px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>18</p>
            </div>
            <div style={{ position: "absolute", left: "294.93px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>19</p>
            </div>
            <div style={{ position: "absolute", left: "351.64px", top: "98px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>20</p>
            </div>
            <div style={{ position: "absolute", left: "11.36px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>21</p>
            </div>
            <div style={{ position: "absolute", left: "68.07px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>22</p>
            </div>
            <div style={{ position: "absolute", left: "124.79px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "16px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>23</p>
            </div>
            <div style={{ position: "absolute", left: "181.5px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "16px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>24</p>
            </div>
            <div style={{ position: "absolute", left: "238.21px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>25</p>
            </div>
            <div style={{ position: "absolute", left: "294.93px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>26</p>
            </div>
            <div style={{ position: "absolute", left: "351.64px", top: "136px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>27</p>
            </div>
            <div style={{ position: "absolute", left: "11.36px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "16px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>28</p>
            </div>
            <div style={{ position: "absolute", left: "68.07px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>29</p>
            </div>
            <div style={{ position: "absolute", left: "124.79px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "17px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>30</p>
            </div>
            <div style={{ position: "absolute", left: "181.5px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>31</p>
            </div>
            <div style={{ position: "absolute", left: "238.21px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "5px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>1</p>
            </div>
            <div style={{ position: "absolute", left: "294.93px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>2</p>
            </div>
            <div style={{ position: "absolute", left: "351.64px", top: "174px", width: "34px", height: "34px", borderRadius: "9px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#c9c9cc" }}>3</p>
            </div>
          </div>
          <svg style={{ width: "397px", height: "1px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 0px #ffffff)", marginBottom: "-1px" }} xmlns="http://www.w3.org/2000/svg" width="397" height="1" viewBox="0 0 397 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 0L397 0" fill="none" stroke="#dfdfdf" strokeWidth="1" strokeDasharray="2.5999999046325684 2.5999999046325684" strokeLinecap="butt"/></svg>
          <div style={{ width: "397px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Clock size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#4f4f51" }}>Time range</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#1f1f21" }}>00:00 – 22:47</p>
          </div>
          <div style={{ width: "397px", height: "34px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "397px", height: "14px", borderRadius: "7px", background: "#f7f7f8", outline: "1px dashed #e6e6ea", outlineOffset: "-1px" }} />
            <div style={{ position: "absolute", left: "0px", top: "1px", width: "376.82px", height: "12px", borderRadius: "4.8px", background: "#6742d5" }}>
              <div style={{ position: "absolute", left: "1px", top: "1px", width: "374.82px", height: "10px", borderRadius: "3.8px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
            </div>
            <p style={{ position: "absolute", left: "0px", top: "20px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>00</p>
            <p style={{ position: "absolute", left: "91.75px", top: "20px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>06</p>
            <p style={{ position: "absolute", left: "192.5px", top: "20px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>12</p>
            <p style={{ position: "absolute", left: "291.75px", top: "20px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>18</p>
            <p style={{ position: "absolute", left: "383px", top: "20px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>24</p>
            <svg style={{ position: "absolute", left: "-7px", top: "0px", width: "14px", height: "14px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 1px rgba(0, 0, 0, 0.1))" }} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none" overflow="visible"><defs><clipPath id="s67_hjx9"><path transform="matrix(1 0 0 1 0 0)" d="M14 7 C14 10.866 10.866 14 7 14 C3.13401 14 0 10.866 0 7 C0 3.13401 3.13401 0 7 0 C10.866 0 14 3.13401 14 7 Z"/></clipPath></defs><path transform="matrix(1 0 0 1 0 0)" d="M14 7 C14 10.866 10.866 14 7 14 C3.13401 14 0 10.866 0 7 C0 3.13401 3.13401 0 7 0 C10.866 0 14 3.13401 14 7 Z" fill="#ffffff"/><g clipPath="url(#s67_hjx9)"><path transform="matrix(1 0 0 1 0 0)" d="M14 7 L12 7 C12 9.76142 9.76142 12 7 12 L7 14 L7 16 C11.9706 16 16 11.9706 16 7 L14 7 Z M7 14 L7 12 C4.23858 12 2 9.76142 2 7 L0 7 L-2 7 C-2 11.9706 2.02944 16 7 16 L7 14 Z M0 7 L2 7 C2 4.23858 4.23858 2 7 2 L7 0 L7 -2 C2.02944 -2 -2 2.02944 -2 7 L0 7 Z M7 0 L7 2 C9.76142 2 12 4.23858 12 7 L14 7 L16 7 C16 2.02944 11.9706 -2 7 -2 L7 0 Z" fill="#744af7"/></g></svg>
            <svg style={{ position: "absolute", left: "369.82px", top: "0px", width: "14px", height: "14px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 1px rgba(0, 0, 0, 0.1))" }} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none" overflow="visible"><defs><clipPath id="s68_hjx9"><path transform="matrix(1 0 0 1 0 0)" d="M14 7 C14 10.866 10.866 14 7 14 C3.13401 14 0 10.866 0 7 C0 3.13401 3.13401 0 7 0 C10.866 0 14 3.13401 14 7 Z"/></clipPath></defs><path transform="matrix(1 0 0 1 0 0)" d="M14 7 C14 10.866 10.866 14 7 14 C3.13401 14 0 10.866 0 7 C0 3.13401 3.13401 0 7 0 C10.866 0 14 3.13401 14 7 Z" fill="#ffffff"/><g clipPath="url(#s68_hjx9)"><path transform="matrix(1 0 0 1 0 0)" d="M14 7 L12 7 C12 9.76142 9.76142 12 7 12 L7 14 L7 16 C11.9706 16 16 11.9706 16 7 L14 7 Z M7 14 L7 12 C4.23858 12 2 9.76142 2 7 L0 7 L-2 7 C-2 11.9706 2.02944 16 7 16 L7 14 Z M0 7 L2 7 C2 4.23858 4.23858 2 7 2 L7 0 L7 -2 C2.02944 -2 -2 2.02944 -2 7 L0 7 Z M7 0 L7 2 C9.76142 2 12 4.23858 12 7 L14 7 L16 7 C16 2.02944 11.9706 -2 7 -2 L7 0 Z" fill="#744af7"/></g></svg>
          </div>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, background: "#fafafa", boxShadow: "inset 0 1px 0 0 #efefef", display: "flex", flexDirection: "row", padding: "13px 12px 12px 12px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <InfoCircle size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#747474", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "170px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#747474" }}>Clips kept until 8 Nov · 30 days</p>
        </div>
        <div style={{ height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 11px 1px 13px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#6c6c6c" }}>Reset</p>
        </div>
        <div style={{ height: "30px", flexShrink: 0, borderRadius: "11px", background: "#6742d5", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ height: "28px", flexShrink: 0, borderRadius: "10px", background: "rgba(119, 76, 255, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff", display: "flex", flexDirection: "row", padding: "0px 10px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "136px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Apply · 1,284 events</p>
          </div>
        </div>
      </div>
    </div>
  );
}
