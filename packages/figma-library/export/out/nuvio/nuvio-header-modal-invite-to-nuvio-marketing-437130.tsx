// Header modal, Invite to Nuvio Marketing (nuvio, Modals) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { UserPlus as UserPlusSolid } from "ingotui-icons/react/solid";
import { X } from "ingotui-icons/react/stroke-rounded";

export function HeaderModalInviteToNuvioMarketing() {
  return (
    <div style={{ width: "520px", height: "103px", display: "flex", flexDirection: "row", padding: "20px 20px 16px 20px", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
      <div style={{ width: "40px", height: "40px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "0px 1px 1px 0px rgba(42, 42, 42, 0.08), 0px 3px 4px -1px rgba(42, 42, 42, 0.14), inset 0px -3px 3px 0px rgba(0, 0, 0, 0.1), inset 0px 3px 3px 0px rgba(255, 255, 255, 0.1), inset 0px 0px 0px 1px rgba(0, 0, 0, 0.2)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <UserPlusSolid size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#171717", display: "block" }} />
      </div>
      <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "208px", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#000000", letterSpacing: "-0.01em" }}>Invite to Nuvio Marketing</p>
        <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#828282", lineHeight: "1.399999976158142" }}>New members can plan campaigns, generate creatives and chat with Nuvio AI.</p>
      </div>
      <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px rgba(232, 232, 232, 0.85)", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
        <X size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
      </div>
    </div>
  );
}
