// Side column (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { Car, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Home, Minus, Plus, Walking } from "ingotui-icons/react/stroke-rounded";

export function SideColumn() {
  return (
    <div style={{ width: "348px", height: "530px", display: "flex", flexDirection: "column", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "348px", flexShrink: 0, borderRadius: "10px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #efefef", display: "flex", flexDirection: "column", padding: "13px 13px 13px 13px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1e1e1e" }}>PTZ control</p>
          <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "rgba(113, 72, 240, 0.08)", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#7148f0" }}>Manual</p>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "16px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "124px", height: "124px", flexShrink: 0, position: "relative" }}>
            <svg style={{ position: "absolute", left: "0px", top: "0px", width: "124px", height: "124px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 1px rgba(0, 0, 0, 0.1))" }} xmlns="http://www.w3.org/2000/svg" width="124" height="124" viewBox="0 0 124 124" fill="none" overflow="visible"><defs><clipPath id="s57_hegi"><path transform="matrix(1 0 0 1 0 0)" d="M124 62 C124 96.2417 96.2417 124 62 124 C27.7583 124 0 96.2417 0 62 C0 27.7583 27.7583 0 62 0 C96.2417 0 124 27.7583 124 62 Z"/></clipPath></defs><path transform="matrix(1 0 0 1 0 0)" d="M124 62 C124 96.2417 96.2417 124 62 124 C27.7583 124 0 96.2417 0 62 C0 27.7583 27.7583 0 62 0 C96.2417 0 124 27.7583 124 62 Z" fill="#ffffff"/><g clipPath="url(#s57_hegi)"><path transform="matrix(1 0 0 1 0 0)" d="M124 62 L123 62 C123 95.6894 95.6894 123 62 123 L62 124 L62 125 C96.7939 125 125 96.7939 125 62 L124 62 Z M62 124 L62 123 C28.3106 123 1 95.6894 1 62 L0 62 L-1 62 C-1 96.7939 27.2061 125 62 125 L62 124 Z M0 62 L1 62 C1 28.3106 28.3106 1 62 1 L62 0 L62 -1 C27.2061 -1 -1 27.2061 -1 62 L0 62 Z M62 0 L62 1 C95.6894 1 123 28.3106 123 62 L124 62 L125 62 C125 27.2061 96.7939 -1 62 -1 L62 0 Z" fill="#efefef"/></g></svg>
            <svg style={{ position: "absolute", left: "22px", top: "22px", width: "80px", height: "80px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" fill="none" overflow="visible"><defs><clipPath id="s58_hegi"><path transform="matrix(1 0 0 1 0 0)" d="M80 40 C80 62.0914 62.0914 80 40 80 C17.9086 80 0 62.0914 0 40 C0 17.9086 17.9086 0 40 0 C62.0914 0 80 17.9086 80 40 Z"/></clipPath></defs><path transform="matrix(1 0 0 1 0 0)" d="M80 40 C80 62.0914 62.0914 80 40 80 C17.9086 80 0 62.0914 0 40 C0 17.9086 17.9086 0 40 0 C62.0914 0 80 17.9086 80 40 Z" fill="#fafafa"/><g clipPath="url(#s58_hegi)"><path transform="matrix(1 0 0 1 0 0)" d="M80 40 L79 40 C79 61.5391 61.5391 79 40 79 L40 80 L40 81 C62.6437 81 81 62.6437 81 40 L80 40 Z M40 80 L40 79 C18.4609 79 1 61.5391 1 40 L0 40 L-1 40 C-1 62.6437 17.3563 81 40 81 L40 80 Z M0 40 L1 40 C1 18.4609 18.4609 1 40 1 L40 0 L40 -1 C17.3563 -1 -1 17.3563 -1 40 L0 40 Z M40 0 L40 1 C61.5391 1 79 18.4609 79 40 L80 40 L81 40 C81 17.3563 62.6437 -1 40 -1 L40 0 Z" fill="#efefef"/></g></svg>
            <ChevronUp size={16} style={{ position: "absolute", left: "54px", top: "4px", width: "16px", height: "16px", color: "#545359", display: "block", flexShrink: 0 }} />
            <ChevronRight size={16} style={{ position: "absolute", left: "104px", top: "54px", width: "16px", height: "16px", color: "#744af7", display: "block", flexShrink: 0 }} />
            <ChevronDown size={16} style={{ position: "absolute", left: "54px", top: "104px", width: "16px", height: "16px", color: "#545359", display: "block", flexShrink: 0 }} />
            <ChevronLeft size={16} style={{ position: "absolute", left: "4px", top: "54px", width: "16px", height: "16px", color: "#545359", display: "block", flexShrink: 0 }} />
            <div style={{ position: "absolute", left: "42px", top: "42px", width: "40px", height: "40px", borderRadius: "20px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Home size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#545359", display: "block" }} />
            </div>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Zoom 2.4×</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "7px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Minus size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#686765", display: "block" }} />
              </div>
              <div style={{ width: "116px", height: "8px", flexShrink: 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "116px", height: "8px", borderRadius: "3.2px", background: "#c9c9ce" }}>
                  <div style={{ position: "absolute", left: "1px", top: "1px", width: "114px", height: "6px", borderRadius: "2.2px", background: "rgba(220, 220, 224, 0.8)", boxShadow: "inset 0px 1px 0px 0px #eeeef1, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
                </div>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "39.44px", height: "8px", borderRadius: "3.2px", background: "#6742d5" }}>
                  <div style={{ position: "absolute", left: "1px", top: "1px", width: "37.44px", height: "6px", borderRadius: "2.2px", background: "rgba(116, 74, 247, 0.8)", boxShadow: "inset 0px 1px 0px 0px #9562ff, 0px 1px 0px 0px rgba(0, 0, 0, 0.25)" }} />
                </div>
              </div>
              <div style={{ width: "26px", height: "26px", flexShrink: 0, borderRadius: "7px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Plus size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#686765", display: "block" }} />
              </div>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "144px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a2a2a2" }}>Pan 112° · Tilt −18°</p>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ height: "28px", flexShrink: 0, borderRadius: "8px", background: "#f4f4f5", boxShadow: "inset 0 0 0 1px #e8e8eb", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "56px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#202020" }}>Bay doors</p>
          </div>
          <div style={{ height: "28px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "47px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#6c6c6c" }}>Cab row</p>
          </div>
          <div style={{ height: "28px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e5e5e5", display: "flex", flexDirection: "row", padding: "1px 11px 1px 11px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "53px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#6c6c6c" }}>Yard gate</p>
          </div>
        </div>
      </div>
      <div style={{ width: "348px", flexShrink: 0, borderRadius: "10px", background: "#fafafa", boxShadow: "inset 0 0 0 1px #efefef", display: "flex", flexDirection: "column", padding: "13px 13px 13px 13px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1e1e1e" }}>Detections · last 15 min</p>
          <div style={{ height: "18px", flexShrink: 0, borderRadius: "6px", background: "#ededed", display: "flex", flexDirection: "row", padding: "0px 6px 0px 6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "7px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#747474" }}>4</p>
          </div>
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", background: "#f4f4f5", boxShadow: "inset 0 0 0 1px #e8e8eb", display: "flex", flexDirection: "row", padding: "6px 6px 6px 6px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "52px", height: "38px", flexShrink: 0, borderRadius: "6px", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "52px", height: "38px", background: "url('https://ingotui.com/library-img/bd09ae50b5d67ac1e101b132bc44e29f0f4bfb3d.png') -75.92px -60.04px / 208px 152px no-repeat" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "115px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Person at cab door</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "139px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>{"22:36:04  "}</span>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#ffcb4b" }}>PERSON 0.91</span>
            </p>
          </div>
          <Walking size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "6px 6px 6px 6px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "52px", height: "38px", flexShrink: 0, borderRadius: "6px", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "52px", height: "38px", background: "url('https://ingotui.com/library-img/bd09ae50b5d67ac1e101b132bc44e29f0f4bfb3d.png') -75.92px -60.04px / 208px 152px no-repeat" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "141px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Cab door handle pulled</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "126px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>{"22:36:41  "}</span>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#f84e48" }}>DOOR 0.88</span>
            </p>
          </div>
          <Car size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "6px 6px 6px 6px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "52px", height: "38px", flexShrink: 0, borderRadius: "6px", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "52px", height: "38px", background: "url('https://ingotui.com/library-img/bd09ae50b5d67ac1e101b132bc44e29f0f4bfb3d.png') -75.92px -60.04px / 208px 152px no-repeat" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "158px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Person walks to yard gate</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "139px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>{"22:38:12  "}</span>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#ffcb4b" }}>PERSON 0.79</span>
            </p>
          </div>
          <Walking size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "6px 6px 6px 6px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "52px", height: "38px", flexShrink: 0, borderRadius: "6px", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "52px", height: "38px", background: "url('https://ingotui.com/library-img/bd09ae50b5d67ac1e101b132bc44e29f0f4bfb3d.png') -75.92px -60.04px / 208px 152px no-repeat" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "118px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1f1f21" }}>Truck idle, lights on</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "146px", lineHeight: "14px", fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#a2a2a2" }}>{"22:41:55  "}</span>
              <span style={{ fontFamily: "'Geist Mono'", fontSize: "11px", fontWeight: 500, color: "#744af7" }}>VEHICLE 0.93</span>
            </p>
          </div>
          <Car size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#8b8b8b", display: "block" }} />
        </div>
      </div>
    </div>
  );
}
