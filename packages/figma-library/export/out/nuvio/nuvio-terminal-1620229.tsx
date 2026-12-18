// Terminal (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist Mono, Geist. Icons: Ingot Icons.
import { Command, Copy, Sparkles } from "ingotui-icons/react/stroke-rounded";

export function Terminal() {
  return (
    <div style={{ width: "536px", height: "222px", borderRadius: "14px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #2b2b2b", display: "flex", flexDirection: "row", padding: "10px 14px 11px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Command size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#8a8a8a", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#9a9a9a" }}>nuvio-cli · spring-launch</p>
        <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Sparkles size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#a28cf8", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "47px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#ffffff" }}>Running</p>
        </div>
        <Copy size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#8a8a8a", display: "block" }} />
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "12px 14px 12px 14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "339px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.7000000476837158" }}>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.7000000476837158" }}>{"$ "}</span>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#ffffff", lineHeight: "1.7000000476837158" }}>nuvio schedule export --project spring-launch</span>
        </p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "198px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5cc08f", lineHeight: "1.7000000476837158" }}>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5cc08f", lineHeight: "1.7000000476837158" }}>{"✓ "}</span>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#b5b5b5", lineHeight: "1.7000000476837158" }}>Loaded 14 posts, 4 emails</span>
        </p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "219px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5cc08f", lineHeight: "1.7000000476837158" }}>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5cc08f", lineHeight: "1.7000000476837158" }}>{"✓ "}</span>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#b5b5b5", lineHeight: "1.7000000476837158" }}>Wrote schedule.csv (18 rows)</span>
        </p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "303px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.7000000476837158" }}>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.7000000476837158" }}>{"$ "}</span>
          <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#ffffff", lineHeight: "1.7000000476837158" }}>nuvio sync notion --db "Launch calendar"</span>
        </p>
        <div style={{ height: "20px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "130px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.7000000476837158" }}>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.7000000476837158" }}>{"→ "}</span>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#b5b5b5", lineHeight: "1.7000000476837158" }}>Syncing 18 items</span>
          </p>
          <div style={{ height: "20px", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", padding: "5.5px 18.65px 0px 18.13px", gap: "8.38px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, background: "#d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, opacity: 0.5, boxShadow: "inset 0 0 0 1px #d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, opacity: 0.5, boxShadow: "inset 0 0 0 1px #d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, opacity: 0.5, boxShadow: "inset 0 0 0 1px #d6d6d6" }} />
            <div style={{ width: "3.62px", height: "12px", flexShrink: 0, opacity: 0.5, boxShadow: "inset 0 0 0 1px #d6d6d6" }} />
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#ffffff", lineHeight: "1.7000000476837158" }}>12/18</p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#ffffff" }}>▌</p>
        </div>
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, boxShadow: "inset 0 1px 0 0 #2b2b2b", display: "flex", flexDirection: "row", padding: "11px 14px 10px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 400, color: "#7d7d7d" }}>exit — · 4.2s</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#d6d6d6" }}>Stop</p>
      </div>
    </div>
  );
}
