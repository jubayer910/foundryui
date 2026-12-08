// Overview (hue, Templates) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Inter, Geist, JetBrains Mono. Icons: Ingot Icons.
import { Activity, AlertTriangle, Bell, Bolt, Calendar, ChartLine, ChevronDown, CircleCheck, Clock, Coins, Command, Dots, Download, File, GitBranch, HelpCircle, Home, Medal, PlayerPlay, Plug, Plus, Robot, Route, Search, Settings, TrendingDown, Wallet, World } from "ingotui-icons/react/stroke-rounded";

export function Overview() {
  return (
    <div style={{ width: "1440px", height: "1084px", background: "#ffffff", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "0px", top: "0px", width: "1440px", height: "1084px", background: "#ffffff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "266px", top: "0px", width: "1174px", height: "72px" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "1134px", height: "32px", overflow: "hidden", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", overflow: "hidden", display: "flex", flexDirection: "row", padding: "9px 13px 9px 13px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <Robot size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#4b4b52", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "98px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#161618" }}>support-agent</p>
              <ChevronDown size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
            <div style={{ width: "295px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", position: "relative" }}>
              <div style={{ position: "absolute", left: "8px", top: "7px", width: "223px", height: "18px", display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Search size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#979797", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "54px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#979797" }}>Search…</p>
              </div>
              <div style={{ position: "absolute", left: "237px", top: "2px", width: "56px", height: "28px", borderRadius: "8px", background: "#fafafa", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 12px 8px 12px", gap: "1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Command size={12} strokeWidth={3} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#555555", display: "block" }} />
                <Plus size={10} strokeWidth={2.4} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#555555", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#555555", textBox: "trim-both cap alphabetic", height: "9px" }}>K</p>
              </div>
            </div>
            <div style={{ width: "64px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ededed", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", left: "34px", top: "2px", width: "28px", height: "28px", borderRadius: "8px", background: "radial-gradient(50% 50% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", overflow: "hidden" }}>
                <svg style={{ position: "absolute", left: "6px", top: "6.17px", width: "16px", height: "16px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 1.5 1.5)" d="M6 1 L6 0.5 C6 0.367392 6.05268 0.240215 6.14645 0.146447 C6.24021 0.0526784 6.36739 2.22045e-16 6.5 0 C6.63261 2.22045e-16 6.75979 0.0526784 6.85355 0.146447 C6.94732 0.240215 7 0.367392 7 0.5 L7 1 C7 1.13261 6.94732 1.25979 6.85355 1.35355 C6.75979 1.44732 6.63261 1.5 6.5 1.5 C6.36739 1.5 6.24021 1.44732 6.14645 1.35355 C6.05268 1.25979 6 1.13261 6 1 Z M6.5 2.5 C5.70887 2.5 4.93552 2.7346 4.27772 3.17412 C3.61992 3.61365 3.10723 4.23836 2.80448 4.96927 C2.50173 5.70017 2.42252 6.50444 2.57686 7.28036 C2.7312 8.05628 3.11216 8.76902 3.67157 9.32843 C4.23098 9.88784 4.94371 10.2688 5.71964 10.4231 C6.49556 10.5775 7.29983 10.4983 8.03073 10.1955 C8.76164 9.89277 9.38635 9.38008 9.82588 8.72228 C10.2654 8.06448 10.5 7.29113 10.5 6.5 C10.4988 5.43949 10.077 4.42275 9.32715 3.67285 C8.57725 2.92296 7.56051 2.50116 6.5 2.5 Z M2.14625 2.85375 C2.24007 2.94757 2.36732 3.00028 2.5 3.00028 C2.63268 3.00028 2.75993 2.94757 2.85375 2.85375 C2.94757 2.75993 3.00028 2.63268 3.00028 2.5 C3.00028 2.36732 2.94757 2.24007 2.85375 2.14625 L2.35375 1.64625 C2.25993 1.55243 2.13268 1.49972 2 1.49972 C1.86732 1.49972 1.74007 1.55243 1.64625 1.64625 C1.55243 1.74007 1.49972 1.86732 1.49972 2 C1.49972 2.13268 1.55243 2.25993 1.64625 2.35375 L2.14625 2.85375 Z M2.14625 10.1462 L1.64625 10.6462 C1.55243 10.7401 1.49972 10.8673 1.49972 11 C1.49972 11.1327 1.55243 11.2599 1.64625 11.3538 C1.74007 11.4476 1.86732 11.5003 2 11.5003 C2.13268 11.5003 2.25993 11.4476 2.35375 11.3538 L2.85375 10.8538 C2.90021 10.8073 2.93706 10.7521 2.9622 10.6914 C2.98734 10.6308 3.00028 10.5657 3.00028 10.5 C3.00028 10.4343 2.98734 10.3692 2.9622 10.3086 C2.93706 10.2479 2.90021 10.1927 2.85375 10.1462 C2.8073 10.0998 2.75214 10.0629 2.69145 10.0378 C2.63075 10.0127 2.5657 9.99972 2.5 9.99972 C2.4343 9.99972 2.36925 10.0127 2.30855 10.0378 C2.24786 10.0629 2.19271 10.0998 2.14625 10.1462 Z M10.5 3 C10.5657 3.00005 10.6307 2.98716 10.6914 2.96207 C10.7521 2.93697 10.8073 2.90017 10.8538 2.85375 L11.3538 2.35375 C11.4476 2.25993 11.5003 2.13268 11.5003 2 C11.5003 1.86732 11.4476 1.74007 11.3538 1.64625 C11.2599 1.55243 11.1327 1.49972 11 1.49972 C10.8673 1.49972 10.7401 1.55243 10.6462 1.64625 L10.1462 2.14625 C10.0762 2.21618 10.0286 2.3053 10.0092 2.40235 C9.98991 2.49939 9.99981 2.59998 10.0377 2.6914 C10.0756 2.78281 10.1397 2.86092 10.222 2.91586 C10.3043 2.9708 10.4011 3.00008 10.5 3 Z M10.8538 10.1462 C10.7599 10.0524 10.6327 9.99972 10.5 9.99972 C10.3673 9.99972 10.2401 10.0524 10.1462 10.1462 C10.0524 10.2401 9.99972 10.3673 9.99972 10.5 C9.99972 10.6327 10.0524 10.7599 10.1462 10.8538 L10.6462 11.3538 C10.6927 11.4002 10.7479 11.4371 10.8086 11.4622 C10.8692 11.4873 10.9343 11.5003 11 11.5003 C11.0657 11.5003 11.1308 11.4873 11.1914 11.4622 C11.2521 11.4371 11.3073 11.4002 11.3538 11.3538 C11.4002 11.3073 11.4371 11.2521 11.4622 11.1914 C11.4873 11.1308 11.5003 11.0657 11.5003 11 C11.5003 10.9343 11.4873 10.8692 11.4622 10.8086 C11.4371 10.7479 11.4002 10.6927 11.3538 10.6462 L10.8538 10.1462 Z M1 6 L0.5 6 C0.367392 6 0.240215 6.05268 0.146447 6.14645 C0.0526784 6.24021 4.44089e-16 6.36739 0 6.5 C2.22045e-16 6.63261 0.0526784 6.75979 0.146447 6.85355 C0.240215 6.94732 0.367392 7 0.5 7 L1 7 C1.13261 7 1.25979 6.94732 1.35355 6.85355 C1.44732 6.75979 1.5 6.63261 1.5 6.5 C1.5 6.36739 1.44732 6.24021 1.35355 6.14645 C1.25979 6.05268 1.13261 6 1 6 Z M6.5 11.5 C6.36739 11.5 6.24021 11.5527 6.14645 11.6464 C6.05268 11.7402 6 11.8674 6 12 L6 12.5 C6 12.6326 6.05268 12.7598 6.14645 12.8536 C6.24021 12.9473 6.36739 13 6.5 13 C6.63261 13 6.75979 12.9473 6.85355 12.8536 C6.94732 12.7598 7 12.6326 7 12.5 L7 12 C7 11.8674 6.94732 11.7402 6.85355 11.6464 C6.75979 11.5527 6.63261 11.5 6.5 11.5 Z M12.5 6 L12 6 C11.8674 6 11.7402 6.05268 11.6464 6.14645 C11.5527 6.24021 11.5 6.36739 11.5 6.5 C11.5 6.63261 11.5527 6.75979 11.6464 6.85355 C11.7402 6.94732 11.8674 7 12 7 L12.5 7 C12.6326 7 12.7598 6.94732 12.8536 6.85355 C12.9473 6.75979 13 6.63261 13 6.5 C13 6.36739 12.9473 6.24021 12.8536 6.14645 C12.7598 6.05268 12.6326 6 12.5 6 Z" fill="#ffffff"/></svg>
              </div>
              <svg style={{ position: "absolute", left: "2px", top: "4px", width: "24px", height: "24px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 2.85 3.199)" d="M17.9497 9.9 L18.9441 10.0056 C18.976 9.7052 18.8704 9.40649 18.6568 9.19289 C18.4432 8.97929 18.1445 8.87369 17.8441 8.90559 L17.9497 9.9 Z M8.04969 0 L9.0441 0.10559 C9.07599 -0.194798 8.9704 -0.493506 8.75679 -0.707107 C8.54319 -0.920707 8.24449 -1.02631 7.9441 -0.99441 L8.04969 0 Z M17.9497 9.9 L17.8441 8.90559 C16.6576 9.03158 15.4579 8.89056 14.3329 8.49287 L13.9996 9.43569 L13.6663 10.3785 C15.0725 10.8756 16.5721 11.0519 18.0553 10.8944 L17.9497 9.9 Z M13.9996 9.43569 L14.3329 8.49287 C13.208 8.09518 12.1862 7.45088 11.3425 6.60717 L10.6354 7.31427 L9.92831 8.02138 C10.9829 9.07602 12.2601 9.88139 13.6663 10.3785 L13.9996 9.43569 Z M10.6354 7.31427 L11.3425 6.60717 C10.4988 5.76346 9.85451 4.7417 9.45682 3.61674 L8.514 3.95004 L7.57118 4.28335 C8.0683 5.68955 8.87367 6.96674 9.92831 8.02138 L10.6354 7.31427 Z M8.514 3.95004 L9.45682 3.61674 C9.05913 2.49178 8.91811 1.29211 9.0441 0.10559 L8.04969 0 L7.05528 -0.10559 C6.89779 1.37756 7.07406 2.87715 7.57118 4.28335 L8.514 3.95004 Z M8.04969 0 L7.9441 -0.99441 C6.06685 -0.795076 4.28436 -0.0684364 2.80278 1.10148 L3.4225 1.8863 L4.04222 2.67112 C5.22749 1.73519 6.65348 1.15388 8.15528 0.99441 L8.04969 0 Z M3.4225 1.8863 L2.80278 1.10148 C1.32119 2.27139 0.201017 3.83679 -0.428194 5.61665 L0.514625 5.94996 L1.45744 6.28326 C1.96081 4.85937 2.85695 3.60705 4.04222 2.67112 L3.4225 1.8863 Z M0.514625 5.94996 L-0.428194 5.61665 C-1.05741 7.39651 -1.16996 9.31812 -0.752832 11.1593 L0.222451 10.9383 L1.19773 10.7174 C0.864034 9.24443 0.954075 7.70715 1.45744 6.28326 L0.514625 5.94996 Z M0.222451 10.9383 L-0.752832 11.1593 C-0.335707 13.0004 0.594054 14.6859 1.92893 16.0208 L2.63604 15.3136 L3.34315 14.6065 C2.27524 13.5386 1.53143 12.1903 1.19773 10.7174 L0.222451 10.9383 Z M2.63604 15.3136 L1.92893 16.0208 C3.26381 17.3556 4.94928 18.2854 6.79042 18.7025 L7.01138 17.7272 L7.23234 16.752 C5.75942 16.4183 4.41105 15.6744 3.34315 14.6065 L2.63604 15.3136 Z M7.01138 17.7272 L6.79042 18.7025 C8.63157 19.1196 10.5532 19.0071 12.333 18.3779 L11.9997 17.4351 L11.6664 16.4922 C10.2425 16.9956 8.70525 17.0857 7.23234 16.752 L7.01138 17.7272 Z M11.9997 17.4351 L12.333 18.3779 C14.1129 17.7487 15.6783 16.6285 16.8482 15.1469 L16.0634 14.5272 L15.2786 13.9075 C14.3426 15.0927 13.0903 15.9889 11.6664 16.4922 L11.9997 17.4351 Z M16.0634 14.5272 L16.8482 15.1469 C18.0181 13.6653 18.7448 11.8828 18.9441 10.0056 L17.9497 9.9 L16.9553 9.79441 C16.7958 11.2962 16.2145 12.7222 15.2786 13.9075 L16.0634 14.5272 Z" fill="#000000"/></svg>
            </div>
            <div style={{ height: "32px", flexShrink: 0, borderRadius: "10px", background: "linear-gradient(90deg, #80d849 0%, #2aba58 100%)", overflow: "hidden", display: "flex", flexDirection: "row", padding: "10px 12px 10px 16px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "104px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#ffffff" }}>New simulation</p>
              <div style={{ width: "1px", height: "16px", flexShrink: 0, background: "rgba(255, 255, 255, 0.25)" }} />
              <ChevronDown size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#ffffff", display: "block" }} />
            </div>
          </div>
        </div>
        <svg style={{ position: "absolute", left: "266px", top: "72px", width: "1174px", height: "1px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="1174" height="1" viewBox="0 0 1174 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L1174 0 L1174 -0.5 L1174 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
        <svg style={{ position: "absolute", left: "275px", top: "145px", width: "1175px", height: "1px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="1175" height="1" viewBox="0 0 1175 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L1175 0 L1175 -0.5 L1175 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
        <svg style={{ position: "absolute", left: "-13px", top: "1064px", width: "1453px", height: "1px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 1px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="1453" height="1" viewBox="0 0 1453 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L1453 0 L1453 -0.5 L1453 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
        <svg style={{ position: "absolute", left: "1420px", top: "141px", width: "1px", height: "923px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(1px 0px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="1" height="923" viewBox="0 0 1 923" fill="none" overflow="visible"><path transform="matrix(0 1 -1 0 0 0)" d="M0 -0.5 L0 0 L923 0 L923 -0.5 L923 -1 L0 -1 L0 -0.5 Z" fill="#e8e8e8"/></svg>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "265px", height: "1064px", overflow: "hidden", display: "flex", flexDirection: "column", padding: "16px 14px 16px 16px", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", padding: "0px 2px 18px 2px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "10px", background: "#161618", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "20px", height: "20px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 2 6)" d="M4 8 C6.20914 8 8 6.20914 8 4 C8 1.79086 6.20914 0 4 0 C1.79086 0 0 1.79086 0 4 C0 6.20914 1.79086 8 4 8 Z" fill="#ffffff"/><path transform="matrix(1 0 0 1 10 6)" d="M4 8 C6.20914 8 8 6.20914 8 4 C8 1.79086 6.20914 0 4 0 C1.79086 0 0 1.79086 0 4 C0 6.20914 1.79086 8 4 8 Z" fill="#ffffff" fillOpacity="0.55"/></svg>
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>Hue</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "87px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 400, color: "#76767e" }}>Northwind AI</p>
            </div>
            <Dots size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#76767e", display: "block" }} />
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", background: "#58c950", boxShadow: "0px 1.4px 1px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Home size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#ffffff" }}>Overview</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <World size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Worlds</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Bolt size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Simulations</p>
            <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "10px", background: "#161618", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#ffffff" }}>3</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <ChartLine size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Evaluations</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Route size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Traces</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Robot size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Agents</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Plug size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Integrations</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Settings size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Settings</p>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 10px 8px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <HelpCircle size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#4b4b52" }}>Docs</p>
          </div>
          <div style={{ alignSelf: "stretch", flex: "1 1 0", minHeight: 0, flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "14px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", overflow: "hidden", display: "flex", flexDirection: "column", padding: "15px 15px 15px 15px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Worlds</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "31px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>3 live</p>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#15a150"/></svg>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Support desk</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "37px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Ready</p>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#2f7bf5"/></svg>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>Fintech ops</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Seeding</p>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#f08a3c"/></svg>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#4b4b52" }}>SRE incident</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#f08a3c" }}>Drift</p>
            </div>
          </div>
          <div style={{ width: "10px", height: "10px", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
          <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "14px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", overflow: "hidden", display: "flex", flexDirection: "column", padding: "15px 15px 15px 15px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ alignSelf: "stretch", flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", background: "#161618", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <File size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#ffffff", display: "block" }} />
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "127px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Weekly eval report</p>
            </div>
            <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>Your Nov 24–30 report for support-agent is ready to share.</p>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", background: "#efefed", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 8px 8px 8px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Download size={14} strokeWidth={2.57} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "85px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>Download PDF</p>
            </div>
          </div>
        </div>
        <svg style={{ position: "absolute", left: "266px", top: "0px", width: "1px", height: "1064px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(1px 0px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="1" height="1064" viewBox="0 0 1 1064" fill="none" overflow="visible"><path transform="matrix(0 1 -1 0 0 0)" d="M0 -0.5 L0 0 L1064 0 L1064 -0.5 L1064 -1 L0 -1 L0 -0.5 Z" fill="#e8e8e8"/></svg>
      </div>
      <div style={{ position: "absolute", left: "266px", top: "146px", width: "1154px", height: "918px" }}>
        <div style={{ position: "absolute", left: "0px", top: "128px", width: "1154px", height: "1px", background: "#ebebeb" }} />
        <div style={{ position: "absolute", left: "231px", top: "0px", width: "1px", height: "128px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "462px", top: "0px", width: "1px", height: "128px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "692px", top: "0px", width: "1px", height: "128px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "923px", top: "0px", width: "1px", height: "128px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "231px", height: "128px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "191px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Bolt size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Runs</p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "119px", height: "43px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>4,286</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "119px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>{"+18.4% "}</span>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>vs. last week</span>
            </p>
          </div>
          <svg style={{ position: "absolute", left: "147px", top: "58px", width: "64px", height: "26px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 4)" d="M0 18 C0.83 17.7 3.52 16.33 5.18 16.13 C6.84 15.93 8.71 17.12 10.36 16.75 C12.02 16.39 13.89 14.57 15.55 13.84 C17.2 13.11 19.07 12.28 20.73 12.18 C22.39 12.08 24.25 13.85 25.91 13.22 C27.57 12.59 29.43 9.26 31.09 8.23 C32.75 7.2 34.61 7.31 36.27 6.78 C37.93 6.24 39.8 5.07 41.45 4.91 C43.11 4.74 44.98 6.17 46.64 5.74 C48.29 5.3 50.16 3.12 51.82 2.2 C53.48 1.29 56.17 0.35 57 0 L57 22 L0 22 L0 18 Z" fill="#20b65a" fillOpacity="0.12"/><path transform="matrix(1 0 0 1 0 4)" d="M-0.254942 17.2947 C-0.644491 17.4355 -0.846141 17.8654 -0.70534 18.2549 C-0.564539 18.6445 -0.134606 18.8461 0.254942 18.7053 L0 18 L-0.254942 17.2947 Z M10.36 16.75 L10.201 16.017 L10.1959 16.0182 L10.36 16.75 Z M15.55 13.84 L15.8519 14.5265 L15.8534 14.5259 L15.55 13.84 Z M36.27 6.78 L36.4981 7.49448 L36.502 7.49321 L36.27 6.78 Z M41.45 4.91 L41.5224 5.65651 L41.5264 5.6561 L41.45 4.91 Z M46.64 5.74 L46.8281 6.46606 L46.8332 6.46468 L46.64 5.74 Z M51.82 2.2 L51.4595 1.54233 L51.4564 1.54401 L51.82 2.2 Z M57.2914 0.69107 C57.6731 0.530126 57.852 0.0902523 57.6911 -0.291415 C57.5301 -0.673082 57.0903 -0.852014 56.7086 -0.69107 L57 0 L57.2914 0.69107 Z M0 18 L0.254942 18.7053 C0.492364 18.6195 0.844634 18.4646 1.22818 18.2958 C1.62454 18.1214 2.08215 17.9195 2.56427 17.721 C3.55041 17.315 4.55245 16.961 5.26971 16.8746 L5.18 16.13 L5.09029 15.3854 C4.14755 15.499 2.97459 15.93 1.99323 16.334 C1.4916 16.5405 1.01734 16.7498 0.624012 16.9229 C0.217866 17.1016 -0.0773641 17.2305 -0.254942 17.2947 L0 18 Z M5.18 16.13 L5.26971 16.8746 C5.92846 16.7952 6.65445 16.9907 7.58724 17.2302 C8.44294 17.4499 9.49634 17.7123 10.5241 17.4818 L10.36 16.75 L10.1959 16.0182 C9.57366 16.1577 8.86706 16.0101 7.96025 15.7773 C7.13055 15.5643 6.09154 15.2648 5.09029 15.3854 L5.18 16.13 Z M10.36 16.75 L10.519 17.483 C11.5093 17.2682 12.5048 16.6381 13.3724 16.0568 C14.2971 15.4373 15.1006 14.8569 15.8519 14.5265 L15.55 13.84 L15.2481 13.1535 C14.3394 13.5531 13.3779 14.2477 12.5375 14.8107 C11.6402 15.4119 10.8707 15.8718 10.201 16.017 L10.36 16.75 Z M15.55 13.84 L15.8534 14.5259 C17.542 13.7788 19.2779 13.0188 20.7751 12.9286 L20.73 12.18 L20.6849 11.4314 C18.8621 11.5412 16.858 12.4412 15.2466 13.1541 L15.55 13.84 Z M20.73 12.18 L20.7751 12.9286 C21.0543 12.9118 21.3783 12.9725 21.7729 13.1017 C22.1765 13.2338 22.5707 13.4072 23.042 13.5953 C23.8987 13.9373 25.0411 14.352 26.1761 13.9212 L25.91 13.22 L25.6439 12.5188 C25.1189 12.718 24.5013 12.5627 23.598 12.2022 C23.1893 12.039 22.7035 11.828 22.2396 11.6761 C21.7667 11.5213 21.2357 11.3982 20.6849 11.4314 L20.73 12.18 Z M25.91 13.22 L26.1761 13.9212 C26.7344 13.7093 27.2499 13.2984 27.706 12.8601 C28.1707 12.4135 28.633 11.879 29.0725 11.3595 C29.5215 10.8289 29.9449 10.3164 30.3632 9.8661 C30.7848 9.41232 31.1575 9.07075 31.4854 8.86729 L31.09 8.23 L30.6946 7.59271 C30.1925 7.90425 29.7102 8.36517 29.2643 8.84515 C28.8151 9.32862 28.3585 9.88108 27.9275 10.3905 C27.487 10.911 27.0693 11.3915 26.6665 11.7786 C26.2551 12.1741 25.9156 12.4157 25.6439 12.5188 L25.91 13.22 Z M31.09 8.23 L31.4854 8.86729 C32.1975 8.42543 32.9694 8.21623 33.8202 8.05427 C34.6307 7.90001 35.6106 7.77782 36.4981 7.49447 L36.27 6.78 L36.0419 6.06553 C35.2694 6.31218 34.4893 6.39999 33.5398 6.58073 C32.6306 6.75377 31.6425 7.00457 30.6946 7.59271 L31.09 8.23 Z M36.27 6.78 L36.502 7.49321 C37.3761 7.20889 38.3247 6.75169 39.1607 6.3912 C40.0395 6.01227 40.8248 5.72414 41.5224 5.6565 L41.45 4.91 L41.3776 4.1635 C40.4252 4.25586 39.4505 4.63273 38.5668 5.0138 C37.6403 5.41331 36.8239 5.81112 36.038 6.06679 L36.27 6.78 Z M41.45 4.91 L41.5264 5.6561 C42.163 5.5909 42.8672 5.83297 43.8163 6.13679 C44.6713 6.41046 45.7576 6.74331 46.8281 6.46604 L46.64 5.74 L46.4519 5.01396 C45.8624 5.16669 45.1837 4.99954 44.2737 4.70821 C43.4578 4.44703 42.397 4.0591 41.3736 4.1639 L41.45 4.91 Z M46.64 5.74 L46.8332 6.46468 C47.8377 6.19682 48.8376 5.43116 49.6988 4.73241 C50.6235 3.98211 51.4291 3.27411 52.1836 2.85599 L51.82 2.2 L51.4564 1.54401 C50.5509 2.04589 49.5915 2.88789 48.7537 3.56759 C47.8524 4.29884 47.0923 4.84318 46.4468 5.01532 L46.64 5.74 Z M51.82 2.2 L52.1805 2.85766 C53.7988 1.97052 56.375 1.07751 57.2914 0.69107 L57 0 L56.7086 -0.69107 C55.965 -0.377507 53.1612 0.609481 51.4595 1.54234 L51.82 2.2 Z" fill="#20b65a"/><path transform="matrix(1 0 0 1 51.5 -1.5)" d="M11 5.5 C11 8.53757 8.53757 11 5.5 11 C2.46243 11 0 8.53757 0 5.5 C0 2.46243 2.46243 0 5.5 0 C8.53757 0 11 2.46243 11 5.5 Z" fill="#20b65a" fillOpacity="0.2"/><path transform="matrix(1 0 0 1 54 1)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
        </div>
        <div style={{ position: "absolute", left: "231px", top: "0px", width: "231px", height: "128px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "191px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <CircleCheck size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Pass rate</p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "122px", height: "43px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>81%</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "122px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>{"+2.4 pts "}</span>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>3rd week up</span>
            </p>
          </div>
          <svg style={{ position: "absolute", left: "147px", top: "58px", width: "64px", height: "26px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 4)" d="M0 18 C0.83 17.59 3.52 15.43 5.18 15.43 C6.84 15.43 8.71 18.41 10.36 18 C12.02 17.59 13.89 14.09 15.55 12.86 C17.2 11.62 19.07 10.29 20.73 10.29 C22.39 10.29 24.25 13.27 25.91 12.86 C27.57 12.45 29.43 8.95 31.09 7.71 C32.75 6.48 34.61 5.14 36.27 5.14 C37.93 5.14 39.8 8.13 41.45 7.71 C43.11 7.3 44.98 3.39 46.64 2.57 C48.29 1.75 50.16 2.98 51.82 2.57 C53.48 2.16 56.17 0.41 57 0 L57 22 L0 22 L0 18 Z" fill="#20b65a" fillOpacity="0.12"/><path transform="matrix(1 0 0 1 0 4)" d="M-0.332166 17.3276 C-0.70354 17.511 -0.855883 17.9608 -0.672433 18.3322 C-0.488983 18.7035 -0.0392088 18.8559 0.332166 18.6724 L0 18 L-0.332166 17.3276 Z M10.36 18 L10.1802 17.2719 L10.1791 17.2721 L10.36 18 Z M15.55 12.86 L15.9965 13.4626 L16.0006 13.4596 L15.55 12.86 Z M31.09 7.71 L30.6435 7.10739 L30.6412 7.10913 L31.09 7.71 Z M41.45 7.71 L41.2702 6.98186 L41.265 6.98318 L41.45 7.71 Z M46.64 2.57 L46.9722 3.24243 L46.9738 3.24163 L46.64 2.57 Z M57.3322 0.672433 C57.7035 0.488983 57.8559 0.0392088 57.6724 -0.332166 C57.489 -0.70354 57.0392 -0.855883 56.6678 -0.672433 L57 0 L57.3322 0.672433 Z M0 18 L0.332166 18.6724 C0.592029 18.5441 0.963561 18.2989 1.33874 18.0517 C1.73636 17.7898 2.18897 17.4902 2.6651 17.2041 C3.14232 16.9173 3.62543 16.6548 4.07686 16.4656 C4.53892 16.272 4.9107 16.18 5.18 16.18 L5.18 15.43 L5.18 14.68 C4.6193 14.68 4.03233 14.858 3.4972 15.0822 C2.95144 15.3108 2.39893 15.614 1.8924 15.9184 C1.38478 16.2235 0.905519 16.5409 0.513449 16.7992 C0.0989392 17.0723 -0.177029 17.2509 -0.332166 17.3276 L0 18 Z M5.18 15.43 L5.18 16.18 C5.38127 16.18 5.66202 16.2751 6.0587 16.5243 C6.45026 16.7703 6.85029 17.0963 7.30983 17.4581 C7.74595 17.8014 8.23938 18.1797 8.74631 18.4391 C9.25471 18.6992 9.87727 18.8928 10.5409 18.7279 L10.36 18 L10.1791 17.2721 C10.0177 17.3122 9.78778 17.287 9.42962 17.1037 C9.07 16.9197 8.6828 16.6299 8.23767 16.2794 C7.81596 15.9475 7.33411 15.5541 6.85661 15.2541 C6.38423 14.9574 5.80873 14.68 5.18 14.68 L5.18 15.43 Z M10.36 18 L10.5398 18.7281 C11.1438 18.5789 11.6869 18.1762 12.1491 17.7456 C12.6236 17.3035 13.092 16.7552 13.5358 16.2121 C13.993 15.6525 14.4136 15.1122 14.8418 14.6123 C15.2686 14.114 15.652 13.7178 15.9965 13.4626 L15.55 12.86 L15.1035 12.2574 C14.618 12.6172 14.1452 13.1197 13.7026 13.6365 C13.2614 14.1516 12.7995 14.7425 12.3742 15.2629 C11.9355 15.7998 11.5214 16.2803 11.1266 16.6481 C10.7194 17.0275 10.4062 17.2161 10.1802 17.2719 L10.36 18 Z M15.55 12.86 L16.0006 13.4596 C16.8261 12.8392 17.6688 12.2257 18.4993 11.7663 C19.3383 11.3021 20.0875 11.04 20.73 11.04 L20.73 10.29 L20.73 9.54 C19.7125 9.54 18.6967 9.94287 17.7732 10.4537 C16.8412 10.9693 15.9239 11.6408 15.0994 12.2604 L15.55 12.86 Z M20.73 10.29 L20.73 11.04 C20.931 11.04 21.2111 11.1349 21.6068 11.384 C21.9976 11.6299 22.3965 11.9558 22.8557 12.3177 C23.2913 12.6612 23.7846 13.0397 24.2924 13.2992 C24.8021 13.5598 25.4251 13.7523 26.0898 13.5881 L25.91 12.86 L25.7302 12.1319 C25.5649 12.1727 25.3329 12.1465 24.9751 11.9636 C24.6154 11.7797 24.2287 11.4901 23.7843 11.1398 C23.3635 10.808 22.8824 10.4145 22.4057 10.1145 C21.9339 9.81756 21.359 9.54 20.73 9.54 L20.73 10.29 Z M25.91 12.86 L26.0898 13.5881 C26.6942 13.4388 27.2367 13.0358 27.6982 12.6048 C28.1719 12.1623 28.6391 11.6135 29.0817 11.0697 C29.5379 10.5092 29.957 9.96825 30.3846 9.46666 C30.8104 8.967 31.1937 8.56869 31.5388 8.31087 L31.09 7.71 L30.6412 7.10913 C30.1563 7.47131 29.6846 7.9755 29.2429 8.49365 C28.803 9.00987 28.3421 9.60208 27.9183 10.1228 C27.4809 10.6602 27.0681 11.1408 26.6743 11.5086 C26.2683 11.8879 25.9558 12.0762 25.7302 12.1319 L25.91 12.86 Z M31.09 7.71 L31.5365 8.3126 C32.3706 7.69458 33.2133 7.08089 34.0442 6.61941 C34.8831 6.15347 35.629 5.89 36.27 5.89 L36.27 5.14 L36.27 4.39 C35.251 4.39 34.2369 4.79653 33.3158 5.30809 C32.3867 5.82411 31.4694 6.49542 30.6435 7.1074 L31.09 7.71 Z M36.27 5.14 L36.27 5.89 C36.4706 5.89 36.751 5.98517 37.1479 6.2352 C37.5396 6.48196 37.9395 6.80879 38.3993 7.1714 C38.8355 7.51541 39.3293 7.89439 39.8369 8.15358 C40.3462 8.41366 40.9703 8.60602 41.635 8.43682 L41.45 7.71 L41.265 6.98318 C41.1047 7.02397 40.8763 7.00009 40.5191 6.81767 C40.1601 6.63436 39.7732 6.34459 39.3282 5.9936 C38.9067 5.66121 38.4248 5.26679 37.9474 4.96605 C37.4752 4.66858 36.8994 4.39 36.27 4.39 L36.27 5.14 Z M41.45 7.71 L41.6298 8.43812 C42.2548 8.28377 42.8052 7.83491 43.2596 7.37812 C43.7304 6.90473 44.1974 6.31779 44.6363 5.75506 C45.0868 5.17764 45.5084 4.62516 45.9224 4.1601 C46.3458 3.68448 46.6941 3.37981 46.9722 3.24243 L46.64 2.57 L46.3078 1.89757 C45.7559 2.17019 45.248 2.66177 44.802 3.16271 C44.3466 3.67421 43.8857 4.27861 43.4537 4.83244 C43.0101 5.40096 42.5946 5.91964 42.1961 6.32032 C41.781 6.73759 41.4752 6.93123 41.2702 6.98188 L41.45 7.71 Z M46.64 2.57 L46.9738 3.24163 C47.558 2.95128 48.2132 3.00084 49.0973 3.15509 C49.8979 3.29477 50.9773 3.55068 51.9998 3.29812 L51.82 2.57 L51.6402 1.84188 C51.0027 1.99932 50.3171 1.84523 49.3552 1.67741 C48.4767 1.52416 47.372 1.36872 46.3062 1.89837 L46.64 2.57 Z M51.82 2.57 L51.9998 3.29812 C52.9366 3.06675 54.1027 2.48007 55.0821 1.94246 C55.5825 1.66779 56.0558 1.39352 56.4491 1.16628 C56.854 0.932328 57.152 0.761409 57.3322 0.672433 L57 0 L56.6678 -0.672433 C56.433 -0.556409 56.0835 -0.354828 55.6987 -0.132529 C55.3023 0.0964843 54.8437 0.362211 54.3604 0.627538 C53.3723 1.16993 52.3634 1.66325 51.6402 1.84188 L51.82 2.57 Z" fill="#20b65a"/><path transform="matrix(1 0 0 1 51.5 -1.5)" d="M11 5.5 C11 8.53757 8.53757 11 5.5 11 C2.46243 11 0 8.53757 0 5.5 C0 2.46243 2.46243 0 5.5 0 C8.53757 0 11 2.46243 11 5.5 Z" fill="#20b65a" fillOpacity="0.2"/><path transform="matrix(1 0 0 1 54 1)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
        </div>
        <div style={{ position: "absolute", left: "462px", top: "0px", width: "230px", height: "128px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "190px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Medal size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Avg score</p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "133px", height: "43px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "44px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>0.86</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "25px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>v2.4</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "133px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>{"+0.04 "}</span>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>vs. v2.3 baseline</span>
            </p>
          </div>
          <svg style={{ position: "absolute", left: "146px", top: "58px", width: "64px", height: "26px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 7)" d="M0 10.5 C0.83 10.02 3.52 7.74 5.18 7.5 C6.84 7.26 8.71 9.24 10.36 9 C12.02 8.76 13.89 6.24 15.55 6 C17.2 5.76 19.07 7.74 20.73 7.5 C22.39 7.26 24.25 4.74 25.91 4.5 C27.57 4.26 29.43 6.24 31.09 6 C32.75 5.76 34.61 3.24 36.27 3 C37.93 2.76 39.8 4.74 41.45 4.5 C43.11 4.26 44.98 1.74 46.64 1.5 C48.29 1.26 50.16 3.24 51.82 3 C53.48 2.76 56.17 0.48 57 0 L57 19 L0 19 L0 10.5 Z" fill="#20b65a" fillOpacity="0.12"/><path transform="matrix(1 0 0 1 0 16)" d="M0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 C-0.5 0.276142 -0.276142 0.5 0 0.5 L0 0 L0 -0.5 Z M57 0.5 C57.2761 0.5 57.5 0.276142 57.5 0 C57.5 -0.276142 57.2761 -0.5 57 -0.5 L57 0 L57 0.5 Z M1.01786 0.5 C1.294 0.5 1.51786 0.276142 1.51786 0 C1.51786 -0.276142 1.294 -0.5 1.01786 -0.5 L1.01786 0 L1.01786 0.5 Z M3.05357 -0.5 C2.77743 -0.5 2.55357 -0.276142 2.55357 0 C2.55357 0.276142 2.77743 0.5 3.05357 0.5 L3.05357 0 L3.05357 -0.5 Z M5.08929 0.5 C5.36543 0.5 5.58929 0.276142 5.58929 0 C5.58929 -0.276142 5.36543 -0.5 5.08929 -0.5 L5.08929 0 L5.08929 0.5 Z M7.125 -0.5 C6.84886 -0.5 6.625 -0.276142 6.625 0 C6.625 0.276142 6.84886 0.5 7.125 0.5 L7.125 0 L7.125 -0.5 Z M9.16071 0.5 C9.43686 0.5 9.66071 0.276142 9.66071 0 C9.66071 -0.276142 9.43686 -0.5 9.16071 -0.5 L9.16071 0 L9.16071 0.5 Z M11.1964 -0.5 C10.9203 -0.5 10.6964 -0.276142 10.6964 0 C10.6964 0.276142 10.9203 0.5 11.1964 0.5 L11.1964 0 L11.1964 -0.5 Z M13.2321 0.5 C13.5083 0.5 13.7321 0.276142 13.7321 0 C13.7321 -0.276142 13.5083 -0.5 13.2321 -0.5 L13.2321 0 L13.2321 0.5 Z M15.2679 -0.5 C14.9917 -0.5 14.7679 -0.276142 14.7679 0 C14.7679 0.276142 14.9917 0.5 15.2679 0.5 L15.2679 0 L15.2679 -0.5 Z M17.3036 0.5 C17.5797 0.5 17.8036 0.276142 17.8036 0 C17.8036 -0.276142 17.5797 -0.5 17.3036 -0.5 L17.3036 0 L17.3036 0.5 Z M19.3393 -0.5 C19.0631 -0.5 18.8393 -0.276142 18.8393 0 C18.8393 0.276142 19.0631 0.5 19.3393 0.5 L19.3393 0 L19.3393 -0.5 Z M21.375 0.5 C21.6511 0.5 21.875 0.276142 21.875 0 C21.875 -0.276142 21.6511 -0.5 21.375 -0.5 L21.375 0 L21.375 0.5 Z M23.4107 -0.5 C23.1346 -0.5 22.9107 -0.276142 22.9107 0 C22.9107 0.276142 23.1346 0.5 23.4107 0.5 L23.4107 0 L23.4107 -0.5 Z M25.4464 0.5 C25.7226 0.5 25.9464 0.276142 25.9464 0 C25.9464 -0.276142 25.7226 -0.5 25.4464 -0.5 L25.4464 0 L25.4464 0.5 Z M27.4821 -0.5 C27.206 -0.5 26.9821 -0.276142 26.9821 0 C26.9821 0.276142 27.206 0.5 27.4821 0.5 L27.4821 0 L27.4821 -0.5 Z M29.5179 0.5 C29.794 0.5 30.0179 0.276142 30.0179 0 C30.0179 -0.276142 29.794 -0.5 29.5179 -0.5 L29.5179 0 L29.5179 0.5 Z M31.5536 -0.5 C31.2774 -0.5 31.0536 -0.276142 31.0536 0 C31.0536 0.276142 31.2774 0.5 31.5536 0.5 L31.5536 0 L31.5536 -0.5 Z M33.5893 0.5 C33.8654 0.5 34.0893 0.276142 34.0893 0 C34.0893 -0.276142 33.8654 -0.5 33.5893 -0.5 L33.5893 0 L33.5893 0.5 Z M35.625 -0.5 C35.3489 -0.5 35.125 -0.276142 35.125 0 C35.125 0.276142 35.3489 0.5 35.625 0.5 L35.625 0 L35.625 -0.5 Z M37.6607 0.5 C37.9369 0.5 38.1607 0.276142 38.1607 0 C38.1607 -0.276142 37.9369 -0.5 37.6607 -0.5 L37.6607 0 L37.6607 0.5 Z M39.6964 -0.5 C39.4203 -0.5 39.1964 -0.276142 39.1964 0 C39.1964 0.276142 39.4203 0.5 39.6964 0.5 L39.6964 0 L39.6964 -0.5 Z M41.7321 0.5 C42.0083 0.5 42.2321 0.276142 42.2321 0 C42.2321 -0.276142 42.0083 -0.5 41.7321 -0.5 L41.7321 0 L41.7321 0.5 Z M43.7679 -0.5 C43.4917 -0.5 43.2679 -0.276142 43.2679 0 C43.2679 0.276142 43.4917 0.5 43.7679 0.5 L43.7679 0 L43.7679 -0.5 Z M45.8036 0.5 C46.0797 0.5 46.3036 0.276142 46.3036 0 C46.3036 -0.276142 46.0797 -0.5 45.8036 -0.5 L45.8036 0 L45.8036 0.5 Z M47.8393 -0.5 C47.5631 -0.5 47.3393 -0.276142 47.3393 0 C47.3393 0.276142 47.5631 0.5 47.8393 0.5 L47.8393 0 L47.8393 -0.5 Z M49.875 0.5 C50.1511 0.5 50.375 0.276142 50.375 0 C50.375 -0.276142 50.1511 -0.5 49.875 -0.5 L49.875 0 L49.875 0.5 Z M51.9107 -0.5 C51.6346 -0.5 51.4107 -0.276142 51.4107 0 C51.4107 0.276142 51.6346 0.5 51.9107 0.5 L51.9107 0 L51.9107 -0.5 Z M53.9464 0.5 C54.2226 0.5 54.4464 0.276142 54.4464 0 C54.4464 -0.276142 54.2226 -0.5 53.9464 -0.5 L53.9464 0 L53.9464 0.5 Z M55.9821 -0.5 C55.706 -0.5 55.4821 -0.276142 55.4821 0 C55.4821 0.276142 55.706 0.5 55.9821 0.5 L55.9821 0 L55.9821 -0.5 Z M0 0 L0 0.5 L1.01786 0.5 L1.01786 0 L1.01786 -0.5 L0 -0.5 L0 0 Z M3.05357 0 L3.05357 0.5 L5.08929 0.5 L5.08929 0 L5.08929 -0.5 L3.05357 -0.5 L3.05357 0 Z M7.125 0 L7.125 0.5 L9.16071 0.5 L9.16071 0 L9.16071 -0.5 L7.125 -0.5 L7.125 0 Z M11.1964 0 L11.1964 0.5 L13.2321 0.5 L13.2321 0 L13.2321 -0.5 L11.1964 -0.5 L11.1964 0 Z M15.2679 0 L15.2679 0.5 L17.3036 0.5 L17.3036 0 L17.3036 -0.5 L15.2679 -0.5 L15.2679 0 Z M19.3393 0 L19.3393 0.5 L21.375 0.5 L21.375 0 L21.375 -0.5 L19.3393 -0.5 L19.3393 0 Z M23.4107 0 L23.4107 0.5 L25.4464 0.5 L25.4464 0 L25.4464 -0.5 L23.4107 -0.5 L23.4107 0 Z M27.4821 0 L27.4821 0.5 L29.5179 0.5 L29.5179 0 L29.5179 -0.5 L27.4821 -0.5 L27.4821 0 Z M31.5536 0 L31.5536 0.5 L33.5893 0.5 L33.5893 0 L33.5893 -0.5 L31.5536 -0.5 L31.5536 0 Z M35.625 0 L35.625 0.5 L37.6607 0.5 L37.6607 0 L37.6607 -0.5 L35.625 -0.5 L35.625 0 Z M39.6964 0 L39.6964 0.5 L41.7321 0.5 L41.7321 0 L41.7321 -0.5 L39.6964 -0.5 L39.6964 0 Z M43.7679 0 L43.7679 0.5 L45.8036 0.5 L45.8036 0 L45.8036 -0.5 L43.7679 -0.5 L43.7679 0 Z M47.8393 0 L47.8393 0.5 L49.875 0.5 L49.875 0 L49.875 -0.5 L47.8393 -0.5 L47.8393 0 Z M51.9107 0 L51.9107 0.5 L53.9464 0.5 L53.9464 0 L53.9464 -0.5 L51.9107 -0.5 L51.9107 0 Z M55.9821 0 L55.9821 0.5 L57 0.5 L57 0 L57 -0.5 L55.9821 -0.5 L55.9821 0 Z" fill="#161618" fillOpacity="0.5"/><path transform="matrix(1 0 0 1 0 7)" d="M-0.375469 9.85075 C-0.734039 10.0581 -0.856614 10.5169 -0.649248 10.8755 C-0.441882 11.234 0.016899 11.3566 0.375469 11.1492 L0 10.5 L-0.375469 9.85075 Z M10.36 9 L10.2527 8.25772 L10.252 8.25781 L10.36 9 Z M15.55 6 L15.6573 6.74228 L15.658 6.74219 L15.55 6 Z M41.45 4.5 L41.3427 3.75772 L41.342 3.75781 L41.45 4.5 Z M46.64 1.5 L46.7473 2.24228 L46.748 2.24219 L46.64 1.5 Z M57.3755 0.649248 C57.734 0.441882 57.8566 -0.016899 57.6493 -0.375469 C57.4419 -0.734039 56.9831 -0.856614 56.6245 -0.649248 L57 0 L57.3755 0.649248 Z M0 10.5 L0.375469 11.1492 C0.624156 11.0054 0.98573 10.7444 1.36504 10.4706 C1.76203 10.1841 2.21731 9.85437 2.6966 9.53282 C3.17672 9.2107 3.6671 8.90623 4.12854 8.67024 C4.5997 8.42927 4.9929 8.28485 5.28732 8.24228 L5.18 7.5 L5.07268 6.75772 C4.5371 6.83515 3.97155 7.06573 3.44552 7.33476 C2.90977 7.60877 2.36453 7.94929 1.8609 8.28718 C1.35644 8.62563 0.879849 8.97091 0.487143 9.25437 C0.0767698 9.55058 -0.209156 9.75457 -0.375469 9.85075 L0 10.5 Z M5.18 7.5 L5.28732 8.24228 C5.53894 8.2059 5.83903 8.24837 6.21567 8.37676 C6.59559 8.50627 6.99174 8.70038 7.44178 8.92253 C7.87261 9.13519 8.35771 9.37609 8.84535 9.5428 C9.33621 9.71061 9.89114 9.82609 10.468 9.74219 L10.36 9 L10.252 8.25781 C10.0039 8.29391 9.70629 8.25189 9.33058 8.12345 C8.95167 7.99391 8.55614 7.79981 8.10572 7.57747 C7.67451 7.36462 7.18878 7.12373 6.69965 6.95699 C6.20722 6.78913 5.65106 6.6741 5.07268 6.75772 L5.18 7.5 Z M10.36 9 L10.4673 9.74228 C11.0353 9.66017 11.5686 9.39366 12.0375 9.09839 C12.5105 8.80052 12.9827 8.43039 13.417 8.09084 C13.8652 7.74039 14.2755 7.42052 14.6719 7.17089 C15.0724 6.91866 15.3953 6.78017 15.6573 6.74228 L15.55 6 L15.4427 5.25772 C14.8747 5.33983 14.3414 5.60634 13.8725 5.90161 C13.3995 6.19948 12.9273 6.56961 12.493 6.90916 C12.0448 7.25961 11.6345 7.57948 11.2381 7.82911 C10.8376 8.08134 10.5147 8.21983 10.2527 8.25772 L10.36 9 Z M15.55 6 L15.658 6.74219 C15.9061 6.70609 16.2037 6.74811 16.5794 6.87655 C16.9583 7.00609 17.3539 7.20019 17.8043 7.42253 C18.2355 7.63538 18.7212 7.87627 19.2104 8.04301 C19.7028 8.21087 20.2589 8.3259 20.8373 8.24228 L20.73 7.5 L20.6227 6.75772 C20.3711 6.7941 20.071 6.75163 19.6943 6.62324 C19.3144 6.49373 18.9183 6.29962 18.4682 6.07747 C18.0374 5.86481 17.5523 5.62391 17.0646 5.4572 C16.5738 5.28939 16.0189 5.17391 15.442 5.25781 L15.55 6 Z M20.73 7.5 L20.8373 8.24228 C21.4055 8.16013 21.9384 7.89346 22.4065 7.598 C22.8787 7.3 23.3498 6.92973 23.7828 6.5902 C24.2298 6.23973 24.6387 5.92 25.034 5.6705 C25.4334 5.41846 25.7555 5.28013 26.0173 5.24228 L25.91 4.5 L25.8027 3.75772 C25.2345 3.83987 24.7016 4.10654 24.2335 4.402 C23.7613 4.7 23.2902 5.07027 22.8572 5.4098 C22.4102 5.76027 22.0013 6.08 21.606 6.3295 C21.2066 6.58154 20.8845 6.71987 20.6227 6.75772 L20.73 7.5 Z M25.91 4.5 L26.0173 5.24228 C26.2689 5.20591 26.5683 5.24836 26.9439 5.37663 C27.323 5.50609 27.718 5.70009 28.1677 5.92234 C28.598 6.13509 29.083 6.37609 29.5714 6.54288 C30.0633 6.71086 30.6189 6.82591 31.1973 6.74228 L31.09 6 L30.9827 5.25772 C30.7311 5.29409 30.4317 5.25164 30.0561 5.12337 C29.677 4.99391 29.282 4.79991 28.8323 4.57766 C28.402 4.36491 27.917 4.12391 27.4286 3.95712 C26.9367 3.78914 26.3811 3.67409 25.8027 3.75772 L25.91 4.5 Z M31.09 6 L31.1973 6.74228 C31.7655 6.66013 32.2984 6.39346 32.7665 6.098 C33.2387 5.8 33.7098 5.42973 34.1428 5.0902 C34.5898 4.73973 34.9987 4.42 35.394 4.1705 C35.7934 3.91846 36.1155 3.78013 36.3773 3.74228 L36.27 3 L36.1627 2.25772 C35.5945 2.33987 35.0616 2.60654 34.5935 2.902 C34.1213 3.2 33.6502 3.57027 33.2172 3.9098 C32.7702 4.26027 32.3613 4.58 31.966 4.8295 C31.5666 5.08154 31.2445 5.21987 30.9827 5.25772 L31.09 6 Z M36.27 3 L36.3773 3.74228 C36.6289 3.7059 36.929 3.74837 37.3057 3.87676 C37.6856 4.00627 38.0817 4.20038 38.5318 4.42253 C38.9626 4.63519 39.4477 4.87609 39.9354 5.0428 C40.4262 5.21061 40.9811 5.32609 41.558 5.24219 L41.45 4.5 L41.342 3.75781 C41.0939 3.79391 40.7963 3.75189 40.4206 3.62345 C40.0417 3.49391 39.6461 3.29981 39.1957 3.07747 C38.7645 2.86462 38.2788 2.62373 37.7896 2.45699 C37.2972 2.28913 36.7411 2.1741 36.1627 2.25772 L36.27 3 Z M41.45 4.5 L41.5573 5.24228 C42.1253 5.16017 42.6586 4.89366 43.1275 4.59839 C43.6005 4.30052 44.0727 3.93039 44.507 3.59084 C44.9552 3.24039 45.3655 2.92052 45.7619 2.67089 C46.1624 2.41866 46.4853 2.28017 46.7473 2.24228 L46.64 1.5 L46.5327 0.757718 C45.9647 0.839834 45.4314 1.10634 44.9625 1.40161 C44.4895 1.69948 44.0173 2.06961 43.583 2.40916 C43.1348 2.75961 42.7245 3.07948 42.3281 3.32911 C41.9276 3.58134 41.6047 3.71983 41.3427 3.75772 L41.45 4.5 Z M46.64 1.5 L46.748 2.24219 C46.9961 2.20609 47.2937 2.24811 47.6694 2.37655 C48.0483 2.50609 48.4439 2.70019 48.8943 2.92253 C49.3255 3.13538 49.8112 3.37627 50.3004 3.54301 C50.7928 3.71087 51.3489 3.8259 51.9273 3.74228 L51.82 3 L51.7127 2.25772 C51.4611 2.2941 51.161 2.25163 50.7843 2.12324 C50.4044 1.99373 50.0083 1.79962 49.5582 1.57747 C49.1274 1.36481 48.6423 1.12391 48.1546 0.9572 C47.6638 0.789391 47.1089 0.67391 46.532 0.75781 L46.64 1.5 Z M51.82 3 L51.9273 3.74228 C52.4629 3.66485 53.0284 3.43427 53.5545 3.16524 C54.0902 2.89123 54.6355 2.55071 55.1391 2.21282 C55.6436 1.87437 56.1202 1.52909 56.5129 1.24563 C56.9232 0.949421 57.2092 0.745429 57.3755 0.649248 L57 0 L56.6245 -0.649248 C56.3758 -0.505429 56.0143 -0.244421 55.635 0.02937 C55.238 0.315913 54.7827 0.645628 54.3034 0.967182 C53.8233 1.28929 53.3329 1.59377 52.8715 1.82976 C52.4003 2.07073 52.0071 2.21515 51.7127 2.25772 L51.82 3 Z" fill="#20b65a"/><path transform="matrix(1 0 0 1 51.5 1.5)" d="M11 5.5 C11 8.53757 8.53757 11 5.5 11 C2.46243 11 0 8.53757 0 5.5 C0 2.46243 2.46243 0 5.5 0 C8.53757 0 11 2.46243 11 5.5 Z" fill="#20b65a" fillOpacity="0.2"/><path transform="matrix(1 0 0 1 54 4)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
        </div>
        <div style={{ position: "absolute", left: "692px", top: "0px", width: "231px", height: "128px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "191px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Activity size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Executions</p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "130px", height: "43px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>648</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "22px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>24h</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "130px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>{"88.1% "}</span>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>completed clean</span>
            </p>
          </div>
          <svg style={{ position: "absolute", left: "147px", top: "58px", width: "64px", height: "26px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 7.6)" d="M0 10.8278 C0.83 9.96778 3.52 5.85778 5.18 5.42778 C6.84 4.99778 8.71 8.70778 10.36 8.12778 C12.02 7.54778 13.89 2.68778 15.55 1.82778 C17.2 0.967784 19.07 1.86778 20.73 2.72778 C22.39 3.58778 24.25 7.65778 25.91 7.22778 C27.57 6.79778 29.43 0.457784 31.09 0.027784 C32.75 -0.402216 34.61 4.29778 36.27 4.52778 C37.93 4.75778 39.8 1.32778 41.45 1.46778 C43.11 1.60778 44.98 5.22778 46.64 5.42778 C48.29 5.62778 50.16 2.95778 51.82 2.72778 C53.48 2.49778 56.17 3.78778 57 3.98778 L57 18.4278 L0 18.4278 L0 10.8278 Z" fill="#20b65a" fillOpacity="0.12"/><path transform="matrix(1 0 0 1 0 7.6)" d="M-0.539659 10.3069 C-0.827308 10.605 -0.818879 11.0798 -0.520834 11.3674 C-0.222788 11.6551 0.252011 11.6467 0.539659 11.3486 L0 10.8278 L-0.539659 10.3069 Z M10.36 8.12778 L10.1126 7.41976 L10.1113 7.42023 L10.36 8.12778 Z M15.55 1.82778 L15.895 2.49372 L15.8966 2.49287 L15.55 1.82778 Z M41.45 1.46778 L41.3866 2.2151 L41.387 2.21513 L41.45 1.46778 Z M46.64 5.42778 L46.7302 4.68323 L46.7297 4.68317 L46.64 5.42778 Z M56.8243 4.71691 C57.227 4.81395 57.6321 4.56617 57.7291 4.16348 C57.8262 3.76079 57.5784 3.35569 57.1757 3.25865 L57 3.98778 L56.8243 4.71691 Z M0 10.8278 L0.539659 11.3486 C0.783914 11.0955 1.13932 10.6343 1.52042 10.1392 C1.91719 9.62369 2.37472 9.02694 2.85656 8.4447 C3.34001 7.8605 3.83297 7.30933 4.29513 6.88367 C4.78004 6.43705 5.14391 6.21189 5.36807 6.15382 L5.18 5.42778 L4.99193 4.70175 C4.38609 4.85868 3.79121 5.30852 3.27893 5.78034 C2.7439 6.27311 2.20124 6.88381 1.70094 7.48837 C1.19903 8.09488 0.724689 8.71375 0.331767 9.22422 C-0.0768242 9.75505 -0.368914 10.13 -0.539659 10.3069 L0 10.8278 Z M5.18 5.42778 L5.36807 6.15382 C5.47768 6.12543 5.67787 6.14104 6.05318 6.3814 C6.42274 6.61807 6.81227 6.9735 7.26921 7.38895 C7.69714 7.77804 8.19343 8.22856 8.70257 8.53353 C9.21268 8.83908 9.88602 9.08938 10.6087 8.83534 L10.36 8.12778 L10.1113 7.42023 C10.009 7.45619 9.82982 7.46024 9.47336 7.24672 C9.11594 7.03263 8.73161 6.69128 8.27829 6.27911 C7.85398 5.89332 7.36163 5.43812 6.86213 5.11823 C6.36838 4.80202 5.71232 4.51514 4.99193 4.70175 L5.18 5.42778 Z M10.36 8.12778 L10.6074 8.83581 C11.2437 8.61349 11.7866 8.04164 12.2265 7.48438 C12.6894 6.89794 13.1511 6.17572 13.5888 5.48375 C14.0365 4.77614 14.4604 4.09823 14.8744 3.54042 C15.3047 2.96078 15.6458 2.62283 15.895 2.49372 L15.55 1.82778 L15.205 1.16185 C14.6242 1.46274 14.1091 2.05479 13.67 2.6464 C13.2146 3.25983 12.756 3.99442 12.3212 4.68182 C11.8764 5.38484 11.4556 6.04012 11.0491 6.55494 C10.6197 7.09893 10.3063 7.35208 10.1126 7.41976 L10.36 8.12778 Z M15.55 1.82778 L15.8966 2.49287 C16.5039 2.17636 17.179 2.16244 17.9507 2.35947 C18.7376 2.56037 19.5489 2.96056 20.385 3.39372 L20.73 2.72778 L21.075 2.06185 C20.2511 1.63501 19.2974 1.15519 18.3218 0.906096 C17.331 0.65313 16.2461 0.619204 15.2034 1.1627 L15.55 1.82778 Z M20.73 2.72778 L20.385 3.39372 C20.6649 3.53872 21.0137 3.85872 21.4418 4.34803 C21.8679 4.83504 22.2742 5.37003 22.7405 5.9376 C23.182 6.47508 23.6684 7.02964 24.1757 7.42089 C24.6706 7.80254 25.3429 8.14945 26.0981 7.95382 L25.91 7.22778 L25.7219 6.50175 C25.6471 6.52112 25.4644 6.52053 25.0918 6.23312 C24.7316 5.95531 24.338 5.51924 23.8995 4.98547 C23.4858 4.48179 23.0121 3.86491 22.5707 3.36035 C22.1313 2.8581 21.6251 2.34685 21.075 2.06185 L20.73 2.72778 Z M25.91 7.22778 L26.0981 7.95382 C26.4947 7.85109 26.8201 7.59705 27.0744 7.33996 C27.3368 7.07458 27.5833 6.74407 27.8135 6.39307 C28.2723 5.69326 28.7307 4.80979 29.1654 3.97377 C29.6107 3.11729 30.0323 2.30826 30.441 1.68495 C30.6446 1.37438 30.8287 1.13568 30.9922 0.970351 C31.1639 0.796737 31.2597 0.758592 31.2781 0.753821 L31.09 0.027784 L30.9019 -0.698253 C30.5053 -0.595524 30.1799 -0.341482 29.9256 -0.0843923 C29.6632 0.180985 29.4167 0.511496 29.1865 0.862495 C28.7277 1.56231 28.2693 2.44578 27.8346 3.2818 C27.3893 4.13828 26.9677 4.94731 26.559 5.57062 C26.3554 5.88118 26.1713 6.11989 26.0078 6.28522 C25.8361 6.45883 25.7403 6.49698 25.7219 6.50175 L25.91 7.22778 Z M31.09 0.027784 L31.2781 0.753821 C31.3065 0.746448 31.4715 0.726985 31.8693 1.07888 C32.2403 1.4071 32.6387 1.90367 33.0844 2.48606 C33.5096 3.04171 33.9793 3.67777 34.4446 4.17801 C34.8821 4.64825 35.4677 5.17379 36.1671 5.27069 L36.27 4.52778 L36.3729 3.78488 C36.2423 3.76678 35.9729 3.61857 35.5429 3.15631 C35.1407 2.72405 34.7304 2.16886 34.2756 1.5745 C33.8413 1.0069 33.3597 0.394713 32.8632 -0.0445576 C32.3935 -0.460167 31.7035 -0.90588 30.9019 -0.698253 L31.09 0.027784 Z M36.27 4.52778 L36.1671 5.27069 C36.8548 5.36597 37.4758 5.07333 37.961 4.7528 C38.455 4.42648 38.9409 3.97995 39.3717 3.58333 C39.825 3.16607 40.223 2.79876 40.6033 2.53696 C40.9942 2.2678 41.2387 2.20255 41.3866 2.2151 L41.45 1.46778 L41.5134 0.720469 C40.8363 0.663015 40.2283 0.974018 39.7527 1.30143 C39.2664 1.63619 38.7838 2.08575 38.3558 2.47974 C37.9054 2.89437 37.5093 3.25346 37.1343 3.5012 C36.7505 3.75474 36.5152 3.8046 36.3729 3.78488 L36.27 4.52778 Z M41.45 1.46778 L41.387 2.21513 C41.563 2.22998 41.8411 2.35489 42.2477 2.69367 C42.6392 3.01983 43.0474 3.4546 43.4962 3.93645 C43.9286 4.40068 44.4015 4.9119 44.8763 5.31567 C45.3363 5.70688 45.9066 6.09485 46.5503 6.1724 L46.64 5.42778 L46.7297 4.68317 C46.5434 4.66072 46.2575 4.52119 45.8481 4.17302 C45.4535 3.83742 45.0439 3.39739 44.5938 2.91411 C44.1601 2.44846 43.6858 1.93949 43.2079 1.54127 C42.7451 1.15568 42.167 0.775587 41.513 0.720437 L41.45 1.46778 Z M46.64 5.42778 L46.5498 6.17233 C47.1775 6.24843 47.764 6.04546 48.2586 5.78774 C48.7553 5.52895 49.2414 5.17026 49.6807 4.83567 C50.1393 4.48638 50.5461 4.16421 50.9481 3.90557 C51.353 3.64509 51.6706 3.50565 51.9229 3.47069 L51.82 2.72778 L51.7171 1.98488 C51.1394 2.06492 50.6007 2.34548 50.1366 2.64406 C49.6696 2.94449 49.1945 3.32043 48.7718 3.6424 C48.3298 3.97906 47.9354 4.26475 47.5654 4.45751 C47.1934 4.65136 46.9275 4.70714 46.7302 4.68323 L46.64 5.42778 Z M51.82 2.72778 L51.9229 3.47069 C52.5649 3.38174 53.5035 3.59036 54.4901 3.91002 C54.9652 4.06398 55.4169 4.2314 55.8146 4.37795 C56.1897 4.51613 56.5636 4.65409 56.8243 4.71691 L57 3.98778 L57.1757 3.25865 C57.0214 3.22148 56.7478 3.12319 56.3332 2.97043 C55.9413 2.82604 55.461 2.64784 54.9524 2.48305 C53.9715 2.16521 52.7351 1.84383 51.7171 1.98488 L51.82 2.72778 Z" fill="#20b65a"/><path transform="matrix(1 0 0 1 51.5 6.06)" d="M11 5.5 C11 8.53757 8.53757 11 5.5 11 C2.46243 11 0 8.53757 0 5.5 C0 2.46243 2.46243 0 5.5 0 C8.53757 0 11 2.46243 11 5.5 Z" fill="#20b65a" fillOpacity="0.2"/><path transform="matrix(1 0 0 1 54 8.56)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#20b65a"/></svg>
        </div>
        <div style={{ position: "absolute", left: "923px", top: "0px", width: "231px", height: "128px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "191px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Wallet size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Spend · Nov</p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "115px", height: "43px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>$512</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>/ $600</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "115px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>{"85% "}</span>
              <span style={{ fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>of budget used</span>
            </p>
          </div>
          <svg style={{ position: "absolute", left: "147px", top: "58px", width: "64px", height: "26px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 4)" d="M0 18 C0.83 17.75 3.52 16.95 5.18 16.42 C6.84 15.88 8.71 15.19 10.36 14.67 C12.02 14.15 13.89 13.7 15.55 13.17 C17.2 12.63 19.07 11.9 20.73 11.33 C22.39 10.77 24.25 10.16 25.91 9.63 C27.57 9.09 29.43 8.54 31.09 8 C32.75 7.46 34.61 6.79 36.27 6.25 C37.93 5.71 39.8 5.15 41.45 4.63 C43.11 4.11 44.98 3.51 46.64 3 C48.29 2.49 50.16 1.9 51.82 1.42 C53.48 0.94 56.17 0.23 57 0 L57 22 L0 22 L0 18 Z" fill="#f08a3c" fillOpacity="0.12"/><path transform="matrix(1 0 0 1 0 4)" d="M-0.216305 17.2819 C-0.612917 17.4013 -0.837593 17.8197 -0.718131 18.2163 C-0.598669 18.6129 -0.180308 18.8376 0.216305 18.7181 L0 18 L-0.216305 17.2819 Z M5.18 16.42 L5.40812 17.1345 L5.41201 17.1332 L5.18 16.42 Z M10.36 14.67 L10.1358 13.9543 L10.1346 13.9547 L10.36 14.67 Z M15.55 13.17 L15.7781 13.8845 L15.7833 13.8828 L15.55 13.17 Z M20.73 11.33 L20.4903 10.6193 L20.4864 10.6207 L20.73 11.33 Z M25.91 9.63 L26.1381 10.3445 L26.142 10.3432 L25.91 9.63 Z M41.45 4.63 L41.2258 3.91429 L41.2246 3.91468 L41.45 4.63 Z M46.64 3 L46.8603 3.71693 L46.8615 3.71655 L46.64 3 Z M57.2003 0.722763 C57.5995 0.612149 57.8334 0.198887 57.7228 -0.200284 C57.6121 -0.599455 57.1989 -0.833377 56.7997 -0.722763 L57 0 L57.2003 0.722763 Z M0 18 L0.216305 18.7181 C1.04046 18.4699 3.74033 17.667 5.40811 17.1345 L5.18 16.42 L4.95189 15.7055 C3.29967 16.233 0.619537 17.0301 -0.216305 17.2819 L0 18 Z M5.18 16.42 L5.41201 17.1332 C6.25032 16.8605 7.14083 16.5502 8.01905 16.2463 C8.90099 15.941 9.77173 15.6418 10.5854 15.3853 L10.36 14.67 L10.1346 13.9547 C9.29827 14.2182 8.40901 14.524 7.52845 14.8287 C6.64417 15.1348 5.76968 15.4395 4.94799 15.7068 L5.18 16.42 Z M10.36 14.67 L10.5842 15.3857 C11.3995 15.1303 12.2687 14.8914 13.1547 14.6467 C14.0352 14.4035 14.9318 14.1547 15.7781 13.8845 L15.55 13.17 L15.3219 12.4555 C14.5082 12.7153 13.6398 12.9565 12.7553 13.2008 C11.8763 13.4436 10.9805 13.6897 10.1358 13.9543 L10.36 14.67 Z M15.55 13.17 L15.7833 13.8828 C17.4169 13.3482 19.3791 12.5868 20.9736 12.0393 L20.73 11.33 L20.4864 10.6207 C18.7609 11.2132 16.9831 11.9118 15.3167 12.4572 L15.55 13.17 Z M20.73 11.33 L20.9697 12.0407 C22.6257 11.482 24.4819 10.8733 26.1381 10.3445 L25.91 9.63 L25.6819 8.91553 C24.0181 9.44673 22.1543 10.058 20.4903 10.6193 L20.73 11.33 Z M25.91 9.63 L26.142 10.3432 C26.966 10.0752 27.8408 9.80426 28.7219 9.53144 C29.6008 9.25926 30.486 8.98516 31.322 8.71321 L31.09 8 L30.858 7.28679 C30.034 7.55484 29.1592 7.82574 28.2781 8.09856 C27.3992 8.37074 26.514 8.64484 25.678 8.91679 L25.91 9.63 Z M31.09 8 L31.322 8.71321 C32.159 8.44094 33.0451 8.13633 33.9238 7.83426 C34.8051 7.53133 35.679 7.23094 36.502 6.96321 L36.27 6.25 L36.038 5.53679 C35.201 5.80906 34.3149 6.11367 33.4362 6.41574 C32.5549 6.71867 31.681 7.01906 30.858 7.28679 L31.09 8 Z M36.27 6.25 L36.502 6.96321 C38.1606 6.42365 40.0077 5.8709 41.6754 5.34532 L41.45 4.63 L41.2246 3.91468 C39.5923 4.4291 37.6994 4.99635 36.038 5.53679 L36.27 6.25 Z M41.45 4.63 L41.6742 5.34571 C43.3423 4.82316 45.2019 4.22642 46.8603 3.71693 L46.64 3 L46.4197 2.28307 C44.7581 2.79358 42.8777 3.39684 41.2258 3.91429 L41.45 4.63 Z M46.64 3 L46.8615 3.71655 C48.518 3.20452 50.377 2.61796 52.0283 2.14048 L51.82 1.42 L51.6117 0.699516 C49.943 1.18204 48.062 1.77548 46.4185 2.28345 L46.64 3 Z M51.82 1.42 L52.0283 2.14048 C53.6861 1.66113 56.3502 0.958327 57.2003 0.722763 L57 0 L56.7997 -0.722763 C55.9898 -0.498327 53.2739 0.218866 51.6117 0.699516 L51.82 1.42 Z" fill="#f08a3c"/><path transform="matrix(1 0 0 1 51.5 -1.5)" d="M11 5.5 C11 8.53757 8.53757 11 5.5 11 C2.46243 11 0 8.53757 0 5.5 C0 2.46243 2.46243 0 5.5 0 C8.53757 0 11 2.46243 11 5.5 Z" fill="#f08a3c" fillOpacity="0.2"/><path transform="matrix(1 0 0 1 54 1)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#f08a3c"/></svg>
        </div>
        <div style={{ position: "absolute", left: "0px", top: "268px", width: "1154px", height: "1px", background: "#ebebeb" }} />
        <div style={{ position: "absolute", left: "289px", top: "128px", width: "1px", height: "140px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "577px", top: "128px", width: "1px", height: "140px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "866px", top: "128px", width: "1px", height: "140px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "0px", top: "128px", width: "289px", height: "140px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "249px", height: "38px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Robot size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "99px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>support-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v2.4</p>
                </div>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "113px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>claude-sonnet-4.5</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "62px", width: "249px", height: "22px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "45px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>99.1%</p>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>uptime · 7d</p>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#15a150"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "45px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>Healthy</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "94px", width: "249px", height: "14px" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "246.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
          </div>
          <p style={{ position: "absolute", left: "20px", top: "116px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "160px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>prod since Nov 26 · score 0.86</p>
        </div>
        <div style={{ position: "absolute", left: "289px", top: "128px", width: "288px", height: "140px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "248px", height: "38px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Robot size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "87px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>billing-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v1.8</p>
                </div>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "47px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>gpt-4.1</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "62px", width: "248px", height: "22px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>97.6%</p>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>uptime · 7d</p>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#15a150"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "45px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>Healthy</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "94px", width: "248px", height: "14px" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
          </div>
          <p style={{ position: "absolute", left: "20px", top: "116px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "156px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>1 regression open · score 0.80</p>
        </div>
        <div style={{ position: "absolute", left: "577px", top: "128px", width: "289px", height: "140px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "249px", height: "38px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Robot size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "113px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>sre-triage-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v0.9</p>
                </div>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "93px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>gemini-2.5-pro</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "62px", width: "249px", height: "22px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "50px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>88.4%</p>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>uptime · 7d</p>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fdf1e6", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#d9822b"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "57px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>Degraded</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "94px", width: "249px", height: "14px" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "246.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
          </div>
          <p style={{ position: "absolute", left: "20px", top: "116px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "156px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#d9822b" }}>since 09:12 today · score 0.69</p>
        </div>
        <div style={{ position: "absolute", left: "866px", top: "128px", width: "288px", height: "140px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "248px", height: "38px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Robot size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "123px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>onboarding-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v1.2</p>
                </div>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>claude-haiku-4.5</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "62px", width: "248px", height: "22px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "49px", lineHeight: "19px", fontFamily: "'Inter'", fontSize: "16px", fontWeight: 600, color: "#161618" }}>96.0%</p>
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>uptime · 7d</p>
            <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#e8f6ee", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#15a150"/></svg>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "45px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#15a150" }}>Healthy</p>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "94px", width: "248px", height: "14px" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "4.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "8.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "13.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "17.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "22px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "26.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "30.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "35.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "39.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "44px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "48.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "52.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "57.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "61.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "66px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "70.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "74.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "79.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "83.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "88px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "92.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "96.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "101.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#f08a3c" }} />
            <div style={{ position: "absolute", left: "105.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "114.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "118.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "123.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "127.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "132px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "136.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "140.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "145.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "149.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "154px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "158.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "162.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "167.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "171.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "176px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "180.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "184.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "189.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "193.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "198px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "202.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "206.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "211.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "215.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "224.4px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "228.8px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "233.2px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "237.6px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "242px", top: "0px", width: "2.4px", height: "14px", borderRadius: "1px", background: "#20b65a" }} />
          </div>
          <p style={{ position: "absolute", left: "20px", top: "116px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "158px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>KYC suite passing · score 0.84</p>
        </div>
        <div style={{ position: "absolute", left: "0px", top: "590px", width: "1154px", height: "1px", background: "#ebebeb" }} />
        <div style={{ position: "absolute", left: "789px", top: "268px", width: "1px", height: "322px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "0px", top: "268px", width: "789px", height: "322px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "749px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <ChartLine size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Run volume</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "14px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <div style={{ width: "9px", height: "9px", flexShrink: 0, borderRadius: "2.5px", background: "linear-gradient(180deg, #3dbf6f 0%, #20b65a 100%)", boxShadow: "inset 0 0 0 1px rgba(25, 142, 70, 0.38), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.32), inset 0px 0px 6px 0px rgba(255, 255, 255, 0.18), 0px 1px 1.5px 0px rgba(13, 13, 18, 0.09)", overflow: "hidden" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#52525b" }}>Passed</p>
              </div>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <div style={{ width: "9px", height: "9px", flexShrink: 0, borderRadius: "2.5px", background: "linear-gradient(180deg, #fbe1cc 0%, #fad7bd 100%)", boxShadow: "inset 0 0 0 1px rgba(228, 131, 57, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.55), inset 0px 0px 6px 0px rgba(255, 255, 255, 0.35), 0px 1px 1.5px 0px rgba(13, 13, 18, 0.04)", overflow: "hidden" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "37px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#52525b" }}>Partial</p>
              </div>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <div style={{ width: "9px", height: "9px", flexShrink: 0, borderRadius: "2.5px", background: "linear-gradient(180deg, #e1625f 0%, #dc4a47 100%)", boxShadow: "inset 0 0 0 1px rgba(172, 58, 55, 0.38), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.32), inset 0px 0px 6px 0px rgba(255, 255, 255, 0.18), 0px 1px 1.5px 0px rgba(13, 13, 18, 0.09)", overflow: "hidden" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#52525b" }}>Failed</p>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "379px", height: "45px", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "baseline", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>4,286</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "83px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>runs this week</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "379px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#15a150" }}>
              <span style={{ fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#15a150" }}>{"+18.4% "}</span>
              <span style={{ fontFamily: "'Inter'", fontSize: "14px", fontWeight: 400, color: "#4b4b52" }}>vs. 3,620 the week before · pass rate up 3 weeks</span>
            </p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "122px", width: "749px", height: "186px" }}>
            <div style={{ position: "absolute", left: "0px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "0px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "0px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "0px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "0px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "0px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "0px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "0px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "74px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "70px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "55.07px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "74px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "70px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "66px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "110.14px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "74px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "70px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "165.21px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "74px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "70px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "66px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "62px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "220.29px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "74px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "275.36px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "166px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "162px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "158px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "154px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "150px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "146px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "142px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "138px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "134px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "130px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "126px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "122px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "118px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "114px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "110px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "106px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "102px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "98px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "94px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "90px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "86px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "82px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "78px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "74px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "70px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "66px", width: "33.07px", height: "2px", opacity: 0.5, borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "330.43px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "385.5px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "440.57px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "495.64px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "550.71px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#27851d" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "605.79px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "660.86px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "166px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "162px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "158px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "154px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "150px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "146px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "142px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "138px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "134px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "130px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "126px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "122px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "118px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "114px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "110px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "106px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "102px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "98px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "94px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "90px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "86px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "82px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "78px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "74px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#20b65a" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "70px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "66px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "62px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#fbd2b0" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "58px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "54px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#dc4a47" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "50px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "46px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "42px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "38px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "34px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "30px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <div style={{ position: "absolute", left: "715.93px", top: "26px", width: "33.07px", height: "2px", borderRadius: "1px", background: "#ececea" }} />
            <p style={{ position: "absolute", left: "10.54px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>17</p>
            <p style={{ position: "absolute", left: "65.61px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>18</p>
            <p style={{ position: "absolute", left: "120.68px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>19</p>
            <p style={{ position: "absolute", left: "174.75px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>20</p>
            <p style={{ position: "absolute", left: "230.82px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>21</p>
            <p style={{ position: "absolute", left: "284.89px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>22</p>
            <p style={{ position: "absolute", left: "339.96px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>23</p>
            <p style={{ position: "absolute", left: "382.04px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Mon 24</p>
            <p style={{ position: "absolute", left: "450.11px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>25</p>
            <p style={{ position: "absolute", left: "505.18px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>26</p>
            <p style={{ position: "absolute", left: "560.75px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>27</p>
            <p style={{ position: "absolute", left: "607.32px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "30px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Fri 28</p>
            <p style={{ position: "absolute", left: "670.39px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>29</p>
            <p style={{ position: "absolute", left: "716.46px", top: "172px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "13px", fontFamily: "'Inter'", fontSize: "11px", fontWeight: 400, color: "#76767e" }}>Today</p>
            <div style={{ position: "absolute", left: "569.82px", top: "6px", width: "105px", height: "17px", borderRadius: "3px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "1px 6px 1px 6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "93px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#000000" }}>Fri 28 · 702 runs</p>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: "789px", top: "268px", width: "365px", height: "322px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "325px", height: "36px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "18px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <PlayerPlay size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "109px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Live simulations</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "118px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>3 running · 2 queued</p>
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618", textDecoration: "underline" }}>View all</p>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "62px", width: "325px", height: "245px", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "325px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "column", padding: "10px 0px 11px 0px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ width: "325px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "121px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Refund edge cases</p>
                <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>SIM-2481</p>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>62%</p>
              </div>
              <div style={{ width: "325px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Robot size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "82px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>support-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v2.4</p>
                </div>
                <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
                <Clock size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "62px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>ETA 18 min</p>
              </div>
              <div style={{ width: "322px", height: "13px", flexShrink: 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "322px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: "0px", top: "-5px", width: "196px", height: "20px", background: "#20b65a", overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "86px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "98px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "110px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "122px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "134px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "146px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "158px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "170px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "182px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "194px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                    <div style={{ position: "absolute", left: "206px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#7cdca1" }} />
                  </div>
                </div>
                <div style={{ position: "absolute", left: "193px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#20b65a", boxShadow: "inset 0 0 0 1px #ffffff" }} />
              </div>
            </div>
            <div style={{ width: "325px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "column", padding: "10px 0px 11px 0px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ width: "325px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "135px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Chargeback disputes</p>
                <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>SIM-2482</p>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>35%</p>
              </div>
              <div style={{ width: "325px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Robot size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "72px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>billing-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v1.8</p>
                </div>
                <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
                <Clock size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "64px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>ETA 26 min</p>
              </div>
              <div style={{ width: "322px", height: "13px", flexShrink: 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "322px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: "0px", top: "-5px", width: "111px", height: "20px", background: "#8ed0fc", overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "74px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "86px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "98px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "110px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                    <div style={{ position: "absolute", left: "122px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#3a9de0" }} />
                  </div>
                </div>
                <div style={{ position: "absolute", left: "108px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#3a9de0", boxShadow: "inset 0 0 0 1px #ffffff" }} />
              </div>
            </div>
            <div style={{ width: "325px", flexShrink: 0, boxShadow: "inset 0 0 0 0px #ebebeb", display: "flex", flexDirection: "column", padding: "10px 0px 10px 0px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ width: "325px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "77px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Pager storm</p>
                <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "15px", fontFamily: "'JetBrains Mono'", fontSize: "11px", fontWeight: 500, color: "#76767e" }}>SIM-2483</p>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "24px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>18%</p>
              </div>
              <div style={{ width: "325px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Robot size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#4b4b52" }}>sre-triage-agent</p>
                <div style={{ height: "20px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 7px 1px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#161618" }}>v0.9</p>
                </div>
                <div style={{ flex: "1 1 0", minWidth: 0, height: "1px", flexShrink: 0 }} />
                <Clock size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#76767e", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>ETA 41 min</p>
              </div>
              <div style={{ width: "322px", height: "13px", flexShrink: 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "1.5px", width: "322px", height: "10px", borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: "0px", top: "-5px", width: "57px", height: "20px", background: "#fbd2b0", overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: "-10px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                    <div style={{ position: "absolute", left: "2px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                    <div style={{ position: "absolute", left: "14px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                    <div style={{ position: "absolute", left: "26px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                    <div style={{ position: "absolute", left: "38px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                    <div style={{ position: "absolute", left: "50px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                    <div style={{ position: "absolute", left: "62px", top: "-2px", width: "6px", height: "29.4px", transform: "rotate(-14.6deg)", transformOrigin: "top left", background: "#f08a3c" }} />
                  </div>
                </div>
                <div style={{ position: "absolute", left: "54px", top: "0px", width: "8px", height: "13px", borderRadius: "4px", background: "#d9822b", boxShadow: "inset 0 0 0 1px #ffffff" }} />
              </div>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: "577px", top: "590px", width: "1px", height: "328px", background: "#e8e8e8" }} />
        <div style={{ position: "absolute", left: "0px", top: "590px", width: "577px", height: "328px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "537px", height: "36px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "18px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <AlertTriangle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 600, color: "#161618" }}>Alerts</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "159px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>4 open · 1 needs action now</p>
            </div>
            <div style={{ flexShrink: 0, borderRadius: "10px", background: "#f3f3f1", display: "flex", flexDirection: "row", padding: "3px 2px 3px 2px", gap: "2px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "23px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.1)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "15px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 600, color: "#161618" }}>All</p>
              </div>
              <div style={{ height: "23px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>Agents</p>
              </div>
              <div style={{ height: "23px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#76767e" }}>Worlds</p>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "68px", width: "537px", height: "224px", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "537px", height: "56px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(220, 74, 71, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Robot size={15} style={{ width: "15px", height: "15px", flexShrink: 0, color: "#dc4a47", display: "block" }} />
              </div>
              <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "169px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>sre-triage-agent degraded</p>
                <p style={{ width: "300px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Uptime 88.4% · wrong-tool calls up 3.1×</p>
              </div>
              <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fcecec", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#dc4a47" }}>Critical</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>09:12</p>
            </div>
            <div style={{ width: "537px", height: "56px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(240, 138, 60, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <World size={15} style={{ width: "15px", height: "15px", flexShrink: 0, color: "#f08a3c", display: "block" }} />
              </div>
              <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "164px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>SRE incident world drifted</p>
                <p style={{ width: "300px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>PagerDuty tool schema changed · 74 scenarios</p>
              </div>
              <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fdf1e6", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>Drift</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Nov 29</p>
            </div>
            <div style={{ width: "537px", height: "56px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(220, 74, 71, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <TrendingDown size={15} style={{ width: "15px", height: "15px", flexShrink: 0, color: "#dc4a47", display: "block" }} />
              </div>
              <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "156px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>R-118 regression on v2.4</p>
                <p style={{ width: "300px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>{"Partial refunds > $500 · 0.91 → 0.74"}</p>
              </div>
              <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fcecec", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#dc4a47" }}>High</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Nov 28</p>
            </div>
            <div style={{ width: "537px", height: "56px", flexShrink: 0, boxShadow: "inset 0 0 0 0px #ebebeb", display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(240, 138, 60, 0.12)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Coins size={15} style={{ width: "15px", height: "15px", flexShrink: 0, color: "#f08a3c", display: "block" }} />
              </div>
              <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "120px", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Nov budget at 85%</p>
                <p style={{ width: "300px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>$512 of $600 · $88 left for 1 day</p>
              </div>
              <div style={{ height: "22px", flexShrink: 0, borderRadius: "6px", background: "#fdf1e6", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 500, color: "#d9822b" }}>Budget</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>08:00</p>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: "577px", top: "590px", width: "577px", height: "328px", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "20px", top: "20px", width: "537px", height: "16px", display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <GitBranch size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#76767e", display: "block" }} />
            <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "16px", fontFamily: "'JetBrains Mono'", fontSize: "12px", fontWeight: 500, color: "#76767e", letterSpacing: "0.04em", textTransform: "uppercase" }}>Recent activity</p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "35px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Today</p>
          </div>
          <div style={{ position: "absolute", left: "32px", top: "70px", width: "1px", height: "214px", background: "#ebebeb" }} />
          <div style={{ position: "absolute", left: "20px", top: "58px", width: "537px", height: "214px", display: "flex", flexDirection: "column", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "537px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "999px", background: "#e8f6ee", boxShadow: "0 0 0 2px #ffffff", display: "flex", flexDirection: "row", padding: "2px 2px 2px 2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "11px", lineHeight: "11px", fontFamily: "'Inter'", fontSize: "9px", fontWeight: 600, color: "#15a150" }}>JL</p>
              </div>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Jordan Lee</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" started "}</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>SIM-2481 Refund edge cases</span>
              </p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>13:44</p>
            </div>
            <div style={{ width: "537px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "999px", background: "#f1edfd", boxShadow: "0 0 0 2px #ffffff", display: "flex", flexDirection: "row", padding: "2px 2px 2px 2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "11px", fontFamily: "'Inter'", fontSize: "9px", fontWeight: 600, color: "#6d4ee6" }}>ER</p>
              </div>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Elena Ruiz</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" raised the gate to "}</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>0.80</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" on Support quality v3"}</span>
              </p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "30px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>12:10</p>
            </div>
            <div style={{ width: "537px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "999px", background: "#eaf1fe", boxShadow: "0 0 0 2px #ffffff", display: "flex", flexDirection: "row", padding: "2px 2px 2px 2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "12px", lineHeight: "11px", fontFamily: "'Inter'", fontSize: "9px", fontWeight: 600, color: "#2f7bf5" }}>PS</p>
              </div>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Priya Shah</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" added 40 examples to "}</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>refunds-edge-cases</span>
              </p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "30px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>11:05</p>
            </div>
            <div style={{ width: "537px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "999px", background: "#fdf1e6", boxShadow: "0 0 0 2px #ffffff", display: "flex", flexDirection: "row", padding: "2px 2px 2px 2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "11px", fontFamily: "'Inter'", fontSize: "9px", fontWeight: 600, color: "#d9822b" }}>NK</p>
              </div>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Noah Kim</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" acknowledged "}</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>sre-triage-agent degraded</span>
              </p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>09:20</p>
            </div>
            <div style={{ width: "537px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "999px", background: "#f3f3f1", boxShadow: "0 0 0 2px #ffffff", display: "flex", flexDirection: "row", padding: "2px 2px 2px 2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "14px", lineHeight: "11px", fontFamily: "'Inter'", fontSize: "9px", fontWeight: 600, color: "#4b4b52" }}>DO</p>
              </div>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Daniel Okafor</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" re-synced the "}</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>PagerDuty</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" tool schema"}</span>
              </p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Nov 29</p>
            </div>
            <div style={{ width: "537px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "999px", background: "#e8f6ee", boxShadow: "0 0 0 2px #ffffff", display: "flex", flexDirection: "row", padding: "2px 2px 2px 2px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "11px", fontFamily: "'Inter'", fontSize: "9px", fontWeight: 600, color: "#15a150" }}>SC</p>
              </div>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "16px", fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 600, color: "#161618" }}>Sam Chen</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 400, color: "#4b4b52" }}>{" flagged 3 transcripts in "}</span>
                <span style={{ fontFamily: "'Inter'", fontSize: "13px", fontWeight: 500, color: "#161618" }}>Tone under pressure</span>
              </p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "15px", fontFamily: "'Inter'", fontSize: "12px", fontWeight: 400, color: "#76767e" }}>Nov 29</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "286px", top: "96.5px", width: "279px", height: "24px", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "93px", lineHeight: "24px", fontFamily: "'Inter'", fontSize: "20px", fontWeight: 600, color: "#161618" }}>Overview</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "176px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 400, color: "#76767e" }}>Sun 30 Nov · Northwind AI</p>
      </div>
      <div style={{ position: "absolute", left: "1105px", top: "92px", width: "315px", height: "33px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "33px", height: "33px", flexShrink: 0, position: "relative" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "33px", height: "33px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Bell size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
          </div>
          <svg style={{ position: "absolute", left: "22px", top: "4px", width: "8px", height: "8px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none" overflow="visible"><defs><clipPath id="s4_0onc"><path transform="matrix(1 0 0 1 0 0)" d="M8 4 C8 6.20914 6.20914 8 4 8 C1.79086 8 0 6.20914 0 4 C0 1.79086 1.79086 0 4 0 C6.20914 0 8 1.79086 8 4 Z"/></clipPath></defs><path transform="matrix(1 0 0 1 0 0)" d="M8 4 C8 6.20914 6.20914 8 4 8 C1.79086 8 0 6.20914 0 4 C0 1.79086 1.79086 0 4 0 C6.20914 0 8 1.79086 8 4 Z" fill="#dc4a47"/><g clipPath="url(#s4_0onc)"><path transform="matrix(1 0 0 1 0 0)" d="M8 4 L6.5 4 C6.5 5.38071 5.38071 6.5 4 6.5 L4 8 L4 9.5 C7.03757 9.5 9.5 7.03757 9.5 4 L8 4 Z M4 8 L4 6.5 C2.61929 6.5 1.5 5.38071 1.5 4 L0 4 L-1.5 4 C-1.5 7.03757 0.962434 9.5 4 9.5 L4 8 Z M0 4 L1.5 4 C1.5 2.61929 2.61929 1.5 4 1.5 L4 0 L4 -1.5 C0.962434 -1.5 -1.5 0.962434 -1.5 4 L0 4 Z M4 0 L4 1.5 C5.38071 1.5 6.5 2.61929 6.5 4 L8 4 L9.5 4 C9.5 0.962434 7.03757 -1.5 4 -1.5 L4 0 Z" fill="#ffffff"/></g></svg>
        </div>
        <div style={{ height: "33px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 13px 1px 13px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Calendar size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "77px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#161618" }}>Last 7 days</p>
          <ChevronDown size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
        </div>
        <div style={{ height: "33px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e6e6e3", display: "flex", flexDirection: "row", padding: "1px 13px 1px 13px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <Plus size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#161618", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "45px", lineHeight: "17px", fontFamily: "'Inter'", fontSize: "14px", fontWeight: 500, color: "#161618" }}>Create</p>
          <ChevronDown size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#161618", display: "block" }} />
        </div>
      </div>
    </div>
  );
}
