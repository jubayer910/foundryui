// Radio card On, Police dispatch (vigil, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { PoliceCar } from "ingotui-icons/react/stroke-rounded";

export function RadioCardOnPoliceDispatch() {
  return (
    <div style={{ width: "257px", height: "96px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d2c8f1, 0px 1px 2px 0px rgba(0, 0, 0, 0.09)", display: "flex", flexDirection: "column", padding: "13px 13px 13px 13px", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#fee6e5", boxShadow: "inset 0 0 0 3px #ffffff, 0px 0px 1px 0px #f84e48", display: "flex", flexDirection: "row", padding: "3px 3px 3px 3px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <PoliceCar size={17} style={{ width: "17px", height: "17px", flexShrink: 0, color: "#f84e48", display: "block" }} />
        </div>
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1f1f21" }}>Police dispatch</p>
        <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "inset 0 0 0 5px #744af7", display: "flex", flexDirection: "row", padding: "5px 5px 5px 5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
      </div>
      <p style={{ width: "233px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#747474" }}>Central PD · priority 1 · clip and location shared</p>
    </div>
  );
}
