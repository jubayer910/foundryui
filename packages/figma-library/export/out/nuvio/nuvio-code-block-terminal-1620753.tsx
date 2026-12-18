// Code block, Terminal (nuvio, AI elements) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist Mono. Icons: Ingot Icons.
import { Copy } from "ingotui-icons/react/stroke-rounded";

export function CodeBlockTerminal() {
  return (
    <div style={{ width: "536px", height: "113px", borderRadius: "12px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #2b2b2b", display: "flex", flexDirection: "row", padding: "8px 12px 9px 12px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#9a9a9a" }}>Create a campaign · bash</p>
        <Copy size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#8a8a8a", display: "block" }} />
      </div>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "10px 14px 10px 14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5a5a5a", lineHeight: "1.649999976158142" }}>{" 1"}</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "331px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#e6e6e6", lineHeight: "1.649999976158142" }}>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#e6e6e6", lineHeight: "1.649999976158142" }}>{"curl "}</span>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#9aa7ff", lineHeight: "1.649999976158142" }}>{"-X POST "}</span>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#8fd6b0", lineHeight: "1.649999976158142" }}>https://api.nuvio.ai/v1/campaigns</span>
          </p>
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5a5a5a", lineHeight: "1.649999976158142" }}>{" 2"}</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "296px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#9aa7ff", lineHeight: "1.649999976158142" }}>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#9aa7ff", lineHeight: "1.649999976158142" }}>{"  -H "}</span>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#8fd6b0", lineHeight: "1.649999976158142" }}>"Authorization: Bearer $NUVIO_KEY"</span>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#7d7d7d", lineHeight: "1.649999976158142" }}>{" \\"}</span>
          </p>
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#5a5a5a", lineHeight: "1.649999976158142" }}>{" 3"}</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "331px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#9aa7ff", lineHeight: "1.649999976158142" }}>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#9aa7ff", lineHeight: "1.649999976158142" }}>{"  -d "}</span>
            <span style={{ fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 400, color: "#8fd6b0", lineHeight: "1.649999976158142" }}>{"'{\"name\":\"Spring Launch\",\"budget\":24000}'"}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
