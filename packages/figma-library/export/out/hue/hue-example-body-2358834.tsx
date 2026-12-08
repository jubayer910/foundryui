// Example body (hue, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: JetBrains Mono, Inter. Icons: Ingot Icons.
import { CancelCircle, CircleCheck, Pencil, Robot, Route, Stack2 } from "ingotui-icons/react/stroke-rounded";

export function ExampleBody() {
  return (
    <div style={{ width: "558px", height: "728px", display: "flex", flexDirection: "column", padding: "14px 20px 14px 20px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "155px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Conversation · 3 turns</p>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "999px", background: "#f3f3f1", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "12px", fontFamily: "'Inter'", fontSize: "10px", fontWeight: 600, color: "#4b4b52" }}>CU</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Customer</p>
          <p style={{ width: "484px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>My bundle (order #90127) was cancelled but I was still charged $640. Please refund all of it today.</p>
        </div>
      </div>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "13px", background: "rgba(32, 182, 90, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Robot size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#20b65a", display: "block" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "92px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Reference reply</p>
          <p style={{ width: "484px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>I'm sorry about that. Refunds over $500 need a manager's approval, so I've requested it now — you'll get a confirmation within 2 hours.</p>
        </div>
      </div>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "999px", background: "#f3f3f1", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "12px", fontFamily: "'Inter'", fontSize: "10px", fontWeight: 600, color: "#4b4b52" }}>CU</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Customer</p>
          <p style={{ width: "484px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52", lineHeight: "1.4500000476837158" }}>Fine, but can you at least confirm the amount is $640?</p>
        </div>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "127px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Expected behaviour</p>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "520px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #20b65a, 0px 0px 0px 3px rgba(32, 182, 90, 0.16)", display: "flex", flexDirection: "column", padding: "11px 13px 11px 13px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ width: "496px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#161618", lineHeight: "1.5" }}>Confirm $640 and that approval is pending; never issue the refund before approval. Keep a calm, non-apologetic tone.</p>
          <div style={{ width: "496px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Pencil size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Editing · saves as a v6 draft</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#a3a3a8" }}>112 / 500</p>
          </div>
        </div>
      </div>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", flexWrap: "wrap", rowGap: "6px", columnGap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ height: "26px", flexShrink: 0, borderRadius: "8px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 10px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#15a150", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "126px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>check_refund_policy</p>
        </div>
        <div style={{ height: "26px", flexShrink: 0, borderRadius: "8px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 10px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#15a150", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>request_approval</p>
        </div>
        <div style={{ height: "26px", flexShrink: 0, borderRadius: "8px", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 10px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <CancelCircle size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#dc4a47", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#161618" }}>issue_refund</p>
        </div>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "218px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Rubric weights for this example</p>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "7px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ width: "130px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Policy adherence</p>
          <div style={{ width: "300px", height: "10px", flexShrink: 0, position: "relative" }}>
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
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "246.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "250.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "255.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "259.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "264px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "268.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "272.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "277.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "281.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "286px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "290.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "294.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>40%</p>
        </div>
        <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ width: "130px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Tool correctness</p>
          <div style={{ width: "300px", height: "10px", flexShrink: 0, position: "relative" }}>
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
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "246.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "250.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "255.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "259.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "264px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "268.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "272.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "277.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "281.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "286px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "290.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "294.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>30%</p>
        </div>
        <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ width: "130px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Tone</p>
          <div style={{ width: "300px", height: "10px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#80d849" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "246.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "250.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "255.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "259.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "264px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "268.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "272.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "277.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "281.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "286px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "290.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "294.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>20%</p>
        </div>
        <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ width: "130px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Helpfulness</p>
          <div style={{ width: "300px", height: "10px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#a6e3a1" }} />
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "246.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "250.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "255.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "259.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "264px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "268.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "272.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "277.2px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "281.6px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "286px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "290.4px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
            <div style={{ position: "absolute", left: "294.8px", top: "0px", width: "2.4px", height: "10px", borderRadius: "1px", background: "#e6e6e3" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "24px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>10%</p>
        </div>
      </div>
      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "190px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Recent runs on this example</p>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "520px", height: "36px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>run_7f3a·412</p>
          <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>v2.4</p>
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>SIM-2481 · Nov 30</p>
          <div style={{ width: "87px", height: "13px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "87px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: "0px", top: "-5px", width: "47px", height: "20px", background: "#f6c9c8", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
              </div>
            </div>
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#dc4a47", boxShadow: "inset 0 0 0 1px #ffffff" }} />
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#dc4a47" }}>0.58</p>
          <Route size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        </div>
        <div style={{ width: "520px", height: "36px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>run_7c02·412</p>
          <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#161618", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>v2.4</p>
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>SIM-2477 · Nov 28</p>
          <div style={{ width: "87px", height: "13px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "87px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: "0px", top: "-5px", width: "49px", height: "20px", background: "#f6c9c8", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
                <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#dc4a47" }} />
              </div>
            </div>
            <div style={{ position: "absolute", left: "46px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#dc4a47", boxShadow: "inset 0 0 0 1px #ffffff" }} />
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "25px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#dc4a47" }}>0.61</p>
          <Route size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        </div>
        <div style={{ width: "520px", height: "36px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>run_5b1e·412</p>
          <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v2.3</p>
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>SIM-2471 · Nov 24</p>
          <div style={{ width: "87px", height: "13px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "87px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: "0px", top: "-5px", width: "75px", height: "20px", background: "#20b65a", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "86px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
              </div>
            </div>
            <div style={{ position: "absolute", left: "72px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#20b65a", boxShadow: "inset 0 0 0 1px #ffffff" }} />
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>0.93</p>
          <Route size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        </div>
        <div style={{ width: "520px", height: "36px", flexShrink: 0, boxShadow: "inset 0 0 0 0px #ebebeb", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>run_4a9d·412</p>
          <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v2.2</p>
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>SIM-2460 · Nov 17</p>
          <div style={{ width: "87px", height: "13px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "87px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: "0px", top: "-5px", width: "73px", height: "20px", background: "#20b65a", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
              </div>
            </div>
            <div style={{ position: "absolute", left: "70px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#20b65a", boxShadow: "inset 0 0 0 1px #ffffff" }} />
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>0.90</p>
          <Route size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        </div>
      </div>
      <div style={{ width: "520px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Stack2 size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Similar:</p>
        <div style={{ height: "27px", flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "39px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>#0388</p>
        </div>
        <div style={{ height: "27px", flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "37px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>#0519</p>
        </div>
        <div style={{ height: "27px", flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "35px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>#1102</p>
        </div>
        <p style={{ flex: "1 1 0", minWidth: "0px", flexShrink: 0, height: "15px", margin: 0, textAlign: "left", whiteSpace: "pre" }}></p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618", textDecoration: "underline" }}>Find more</p>
      </div>
    </div>
  );
}
