// Activity page, filter menu (nuvio, Templates) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist, Geist Mono. Icons: Ingot Icons.
import { AlertTriangle, Bell, Calendar, Check, ChevronRight, CircleCheck, Clock, Command, Download, Filter, GitMerge, Pencil, Plus, Search, Sparkles, TrendingUp } from "ingotui-icons/react/stroke-rounded";
import { Activity as ActivitySolid, Circle as CircleSolid, Documents as DocumentsSolid, FileEdit as FileEditSolid, GitMerge as GitMergeSolid, Home as HomeSolid, Megaphone as MegaphoneSolid, Photo as PhotoSolid, Plug as PlugSolid, Settings as SettingsSolid } from "ingotui-icons/react/solid";

export function ActivityPageFilterMenu() {
  return (
    <div style={{ width: "1440px", height: "1018px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.34)", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: "0px", top: "0px", width: "1440px", height: "1018px", background: "#ffffff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "246px", height: "1018px", background: "#f7f7f7", overflow: "hidden" }}>
          <svg style={{ position: "absolute", left: "25px", top: "26.37px", width: "86px", height: "19.26px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="86" height="19.26" viewBox="0 0 86 19.26" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M3.85178 0 C1.7245 0 0 1.7245 0 3.85178 L0 15.4071 C0 17.5344 1.7245 19.2589 3.85178 19.2589 L15.4071 19.2589 C17.5344 19.2589 19.2589 17.5344 19.2589 15.4071 L19.2589 3.85178 C19.2589 1.7245 17.5344 0 15.4071 0 L3.85178 0 Z M5.2962 7.46283 L10.0938 7.46283 L4.44507 13.1116 L6.14733 14.8138 L11.7961 9.16509 L11.7961 13.9627 L14.2034 13.9627 L14.2034 6.25915 C14.2034 5.59437 13.6645 5.05546 12.9998 5.05546 L5.2962 5.05546 L5.2962 7.46283 Z" fill="#929292" fillRule="evenodd"/><path transform="matrix(1 0 0 1 26.262 1.311)" d="M0 16.3648 L0 0.204845 L3.4596 0.204845 L10.4243 12.359 L10.4243 0.204845 L13.3832 0.204845 L13.3832 16.3648 L9.83255 16.3648 L2.95887 4.55211 L2.95887 16.3648 L0 16.3648 Z" fill="#6e6e6e"/><path transform="matrix(1 0 0 1 26.262 1.311)" d="M20.4041 16.6379 C19.175 16.6379 18.1963 16.2358 17.468 15.4316 C16.7548 14.6123 16.3982 13.4818 16.3982 12.0403 L16.3982 4.2107 L19.3116 4.2107 L19.3116 11.312 C19.3116 12.3286 19.4785 13.0797 19.8123 13.5653 C20.1613 14.0357 20.6848 14.2709 21.3828 14.2709 C22.1718 14.2709 22.7788 14.0129 23.2036 13.497 C23.6437 12.9659 23.8637 12.1996 23.8637 11.1982 L23.8637 4.2107 L26.7771 4.2107 L26.7771 16.3648 L24.1141 16.3648 L24.0458 13.019 L24.41 13.1328 C24.2279 14.286 23.7954 15.1585 23.1126 15.7503 C22.4298 16.3421 21.527 16.6379 20.4041 16.6379 Z" fill="#6e6e6e"/><path transform="matrix(1 0 0 1 26.262 1.311)" d="M32.8575 16.3648 L28.4192 4.2107 L31.4919 4.2107 L34.5873 13.4287 L37.6827 4.2107 L40.7554 4.2107 L36.3171 16.3648 L32.8575 16.3648 Z" fill="#6e6e6e"/><path transform="matrix(1 0 0 1 26.262 1.311)" d="M42.604 16.3648 L42.604 4.2107 L45.5173 4.2107 L45.5173 16.3648 L42.604 16.3648 Z M42.5585 2.5947 L42.5585 0 L45.5856 0 L45.5856 2.5947 L42.5585 2.5947 Z" fill="#6e6e6e"/><path transform="matrix(1 0 0 1 26.262 1.311)" d="M53.7746 16.6379 C52.5759 16.6379 51.5213 16.38 50.6109 15.8641 C49.7156 15.333 49.0176 14.5895 48.5169 13.6336 C48.0313 12.6776 47.7886 11.5623 47.7886 10.2878 C47.7886 8.998 48.0313 7.88273 48.5169 6.94196 C49.0176 5.98602 49.7156 5.2501 50.6109 4.73419 C51.5213 4.20311 52.5759 3.93757 53.7746 3.93757 C54.9733 3.93757 56.0203 4.20311 56.9155 4.73419 C57.8108 5.2501 58.5012 5.98602 58.9867 6.94196 C59.4875 7.88273 59.7379 8.998 59.7379 10.2878 C59.7379 11.5623 59.4875 12.6776 58.9867 13.6336 C58.5012 14.5895 57.8108 15.333 56.9155 15.8641 C56.0203 16.38 54.9733 16.6379 53.7746 16.6379 Z M53.7746 14.2709 C54.7154 14.2709 55.4361 13.9219 55.9368 13.2239 C56.4527 12.5259 56.7107 11.5472 56.7107 10.2878 C56.7107 9.04352 56.4527 8.0724 55.9368 7.37441 C55.4361 6.66125 54.7154 6.30467 53.7746 6.30467 C52.8338 6.30467 52.1055 6.66125 51.5896 7.37441 C51.0737 8.0724 50.8157 9.04352 50.8157 10.2878 C50.8157 11.5472 51.0737 12.5259 51.5896 13.2239 C52.1055 13.9219 52.8338 14.2709 53.7746 14.2709 Z" fill="#6e6e6e"/></svg>
          <div style={{ position: "absolute", left: "12px", top: "88px", width: "222px", height: "30px", borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "0px 6px 0px 12px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "210px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb, 0px 1px 3px 0px rgba(15, 23, 41, 0.04)", overflow: "hidden", position: "relative" }}>
              <svg style={{ position: "absolute", left: "8px", top: "6px", width: "18px", height: "18px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 1.969 1.969)" d="M14.0625 7.03125 C14.0625 7.25503 13.9736 7.46964 13.8154 7.62787 C13.6571 7.7861 13.4425 7.875 13.2188 7.875 L7.875 7.875 L7.875 13.2188 C7.875 13.4425 7.7861 13.6571 7.62787 13.8154 C7.46964 13.9736 7.25503 14.0625 7.03125 14.0625 C6.80747 14.0625 6.59286 13.9736 6.43463 13.8154 C6.27639 13.6571 6.1875 13.4425 6.1875 13.2188 L6.1875 7.875 L0.84375 7.875 C0.619974 7.875 0.405362 7.7861 0.247129 7.62787 C0.0888949 7.46964 0 7.25503 0 7.03125 C0 6.80747 0.0888949 6.59286 0.247129 6.43463 C0.405362 6.27639 0.619974 6.1875 0.84375 6.1875 L6.1875 6.1875 L6.1875 0.84375 C6.1875 0.619974 6.27639 0.405362 6.43463 0.247129 C6.59286 0.0888949 6.80747 2.498e-16 7.03125 0 C7.25503 0 7.46964 0.0888949 7.62787 0.247129 C7.7861 0.405362 7.875 0.619974 7.875 0.84375 L7.875 6.1875 L13.2188 6.1875 C13.4425 6.1875 13.6571 6.27639 13.8154 6.43463 C13.9736 6.59286 14.0625 6.80747 14.0625 7.03125 Z" fill="#2d2d2d"/></svg>
              <p style={{ position: "absolute", left: "30px", top: "5px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "85px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717", lineHeight: "1.399999976158142" }}>New Session</p>
              <div style={{ position: "absolute", left: "160px", top: "2px", width: "49px", height: "26px", borderRadius: "8px", background: "#f2f1ed", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 8px 8px 8px", gap: "1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                <Command size={12} strokeWidth={3} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#555555", display: "block" }} />
                <Plus size={10} strokeWidth={2.4} style={{ width: "10px", height: "10px", flexShrink: 0, color: "#555555", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#555555", textBox: "trim-both cap alphabetic", height: "9px" }}>N</p>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "12px", top: "134px", width: "222px", height: "200px", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "0px 6px 0px 12px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ width: "210px", height: "30px", flexShrink: 0, borderRadius: "10px", overflow: "hidden", position: "relative" }}>
                <HomeSolid size={16} style={{ position: "absolute", left: "8px", top: "7px", width: "16px", height: "16px", color: "#b3b3b3", display: "block", flexShrink: 0 }} />
                <p style={{ position: "absolute", left: "32px", top: "5px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "39px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61", lineHeight: "1.399999976158142" }}>Home</p>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px", background: "#f2f1ed", boxShadow: "inset 0 0 0 1px #f2f1ed" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <ActivitySolid size={16} strokeWidth={3.38} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "51px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Activity</p>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <MegaphoneSolid size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "74px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Campaigns</p>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <PhotoSolid size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "63px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Creatives</p>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <FileEditSolid size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "39px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Briefs</p>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <GitMergeSolid size={16} strokeWidth={3.38} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "70px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Workflows</p>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "12px", top: "350px", width: "222px", height: "147px", display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "222px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <svg style={{ width: "222px", height: "1px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 2px 0px #ffffff)", marginBottom: "-1px" }} xmlns="http://www.w3.org/2000/svg" width="222" height="1" viewBox="0 0 222 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L222 0 L222 -0.5 L222 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
                <div style={{ alignSelf: "stretch", height: "36px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <div style={{ alignSelf: "stretch", height: "36px", flexShrink: 0, borderRadius: "10px", display: "flex", flexDirection: "column", padding: "10px 20px 10px 20px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "53px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#a6a6a6", lineHeight: "20px" }}>Projects</p>
                    <svg style={{ position: "absolute", left: "186px", top: "10px", width: "16px", height: "16px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 1.75 1.75)" d="M12.5 6.25 C12.5 6.44891 12.421 6.63968 12.2803 6.78033 C12.1397 6.92098 11.9489 7 11.75 7 L7 7 L7 11.75 C7 11.9489 6.92098 12.1397 6.78033 12.2803 C6.63968 12.421 6.44891 12.5 6.25 12.5 C6.05109 12.5 5.86032 12.421 5.71967 12.2803 C5.57902 12.1397 5.5 11.9489 5.5 11.75 L5.5 7 L0.75 7 C0.551088 7 0.360322 6.92098 0.21967 6.78033 C0.0790177 6.63968 0 6.44891 0 6.25 C0 6.05109 0.0790177 5.86032 0.21967 5.71967 C0.360322 5.57902 0.551088 5.5 0.75 5.5 L5.5 5.5 L5.5 0.75 C5.5 0.551088 5.57902 0.360322 5.71967 0.21967 C5.86032 0.0790177 6.05109 2.22045e-16 6.25 0 C6.44891 0 6.63968 0.0790177 6.78033 0.21967 C6.92098 0.360322 7 0.551088 7 0.75 L7 5.5 L11.75 5.5 C11.9489 5.5 12.1397 5.57902 12.2803 5.71967 C12.421 5.86032 12.5 6.05109 12.5 6.25 Z" fill="#b3b3b3"/></svg>
                  </div>
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "0px 6px 0px 12px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ width: "210px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ebebeb, 0px 1px 3px 0px rgba(15, 23, 41, 0.04)", overflow: "hidden", position: "relative" }}>
                  <DocumentsSolid size={16} strokeWidth={2.25} style={{ position: "absolute", left: "8px", top: "6px", width: "16px", height: "16px", color: "#ffffff", display: "block", flexShrink: 0 }} />
                  <p style={{ position: "absolute", left: "30px", top: "5px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "95px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61", lineHeight: "1.399999976158142" }}>Spring Launch</p>
                  <div style={{ position: "absolute", left: "182px", top: "2px", width: "26px", height: "26px", borderRadius: "8px", background: "#f2f1ed", overflow: "hidden", display: "flex", flexDirection: "row", padding: "8px 8px 8px 8px", gap: "1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "7px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>7</p>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 28px 0px 28px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ width: "191px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <svg style={{ width: "10px", height: "51px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="10" height="51" viewBox="0 0 10 51" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0.5 0 C0.5 -0.276142 0.276142 -0.5 0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 L0 0 L0.5 0 Z M10 17.5 C10.2761 17.5 10.5 17.2761 10.5 17 C10.5 16.7239 10.2761 16.5 10 16.5 L10 17 L10 17.5 Z M0 0 L-0.5 0 L-0.5 10 L0 10 L0.5 10 L0.5 0 L0 0 Z M7 17 L7 17.5 L10 17.5 L10 17 L10 16.5 L7 16.5 L7 17 Z M0 10 L-0.5 10 C-0.5 14.1421 2.85786 17.5 7 17.5 L7 17 L7 16.5 C3.41015 16.5 0.5 13.5899 0.5 10 L0 10 Z" fill="#e8e8e8"/><path transform="matrix(1 0 0 1 0 6)" d="M0.5 0 C0.5 -0.276142 0.276142 -0.5 0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 L0 0 L0.5 0 Z M9 45.5 C9.27614 45.5 9.5 45.2761 9.5 45 C9.5 44.7239 9.27614 44.5 9 44.5 L9 45 L9 45.5 Z M0 0 L-0.5 0 L-0.5 36 L0 36 L0.5 36 L0.5 0 L0 0 Z M0 36 L-0.5 36 C-0.5 41.2467 3.7533 45.5 9 45.5 L9 45 L9 44.5 C4.30558 44.5 0.5 40.6944 0.5 36 L0 36 Z" fill="#e8e8e8"/></svg>
                <div style={{ width: "177px", height: "68px", flexShrink: 0, position: "relative" }}>
                  <div style={{ position: "absolute", left: "0px", top: "0px", width: "177px", height: "34px", borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 0px 8px 0px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
                    <div style={{ position: "absolute", left: "0px", top: "2px", width: "177px", height: "30px", borderRadius: "10px" }} />
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                      <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "73px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Paid Social</p>
                    </div>
                  </div>
                  <div style={{ position: "absolute", left: "0px", top: "34px", width: "177px", height: "34px", borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 0px 8px 0px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
                    <div style={{ position: "absolute", left: "0px", top: "2px", width: "177px", height: "30px", borderRadius: "10px" }} />
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                      <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "90px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Email Nurture</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "12px", top: "508px", width: "222px", height: "112px", display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <svg style={{ width: "222px", height: "1px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(0px 2px 0px #ffffff)", marginBottom: "-1px" }} xmlns="http://www.w3.org/2000/svg" width="222" height="1" viewBox="0 0 222 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L222 0 L222 -0.5 L222 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
            <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "36px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ alignSelf: "stretch", height: "36px", flexShrink: 0, borderRadius: "10px", display: "flex", flexDirection: "column", padding: "10px 20px 10px 20px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "85px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#a6a6a6", lineHeight: "20px" }}>Management</p>
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
                  <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
                  <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                    <PlugSolid size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "80px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Integrations</p>
                  </div>
                </div>
                <div style={{ alignSelf: "stretch", flexShrink: 0, borderRadius: "10px", filter: "drop-shadow(0px 0.4px 0.5px rgba(0, 0, 0, 0.06))", display: "flex", flexDirection: "column", padding: "8px 20px 8px 20px", gap: "10px", justifyContent: "center", alignItems: "flex-start", boxSizing: "border-box", position: "relative" }}>
                  <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
                  <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                    <SettingsSolid size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "55px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Settings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "12px", top: "944px", width: "224px", height: "55px", borderRadius: "12px", background: "#ffffff", boxShadow: "0px 1px 0px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)", overflow: "hidden", display: "flex", flexDirection: "row", padding: "10px 10px 10px 10px", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "199px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "100px", background: "#c3c3c3", overflow: "hidden", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ width: "32px", height: "32px", flexShrink: 0, background: "url('https://ingotui.com/library-img/232efcbc3e38653b836fdc20a462210bf2f00cbb.png') center / cover no-repeat" }} />
                </div>
                <div style={{ flexShrink: 0, overflow: "hidden", display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "72px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 600, color: "#0f1115" }}>Daniel Kim</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "102px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#636b78" }}>Head of Marketing</p>
                </div>
              </div>
              <div style={{ position: "relative", flexShrink: 0, alignSelf: "flex-start", marginTop: "9.5px", width: "16px", height: "16px" }}>
                <CircleSolid size={16} style={{ position: "absolute", left: "16px", top: "0px", width: "16px", height: "16px", transform: "rotate(90deg)", transformOrigin: "top left", color: "#b3b3b3", display: "block", flexShrink: 0 }} />
              </div>
            </div>
          </div>
          <svg style={{ position: "absolute", left: "0px", top: "72px", width: "249px", height: "1px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="249" height="1" viewBox="0 0 249 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 -5.55112e-17 L249 -5.55112e-17 L249 -0.5 L249 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
        </div>
        <svg style={{ position: "absolute", left: "246px", top: "0px", width: "1px", height: "1121px", display: "block", lineHeight: 0, overflow: "visible", filter: "drop-shadow(2px 0px 0px #ffffff)" }} xmlns="http://www.w3.org/2000/svg" width="1" height="1121" viewBox="0 0 1 1121" fill="none" overflow="visible"><path transform="matrix(0 1 -1 0 0 0)" d="M0 -0.5 L0 0 L1121 0 L1121 -0.5 L1121 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
        <div style={{ position: "absolute", left: "247px", top: "0px", width: "1193px", height: "72px", background: "#ffffff" }}>
          <div style={{ position: "absolute", left: "723px", top: "20px", width: "450px", height: "32px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "13px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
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
            </div>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 0.85px #e8e8e8", overflow: "hidden", position: "relative" }}>
                  <Bell size={19.2} strokeWidth={1.6} style={{ position: "absolute", left: "6.4px", top: "6.23px", width: "19.2px", height: "20.4px", color: "#686765", display: "block", flexShrink: 0 }} />
                </div>
                <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 0.63px #e8e8e8", overflow: "hidden", position: "relative" }}>
                  <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 0.63px #e8e8e8", overflow: "hidden" }}>
                    <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", background: "url('https://ingotui.com/library-img/232efcbc3e38653b836fdc20a462210bf2f00cbb.png') center / cover no-repeat" }} />
                  </div>
                </div>
              </div>
              <div style={{ width: "64px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #ededed", overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", left: "34px", top: "2px", width: "28px", height: "28px", borderRadius: "8px", background: "radial-gradient(50% 50% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", overflow: "hidden" }}>
                  <svg style={{ position: "absolute", left: "6px", top: "6.17px", width: "16px", height: "16px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 1.5 1.5)" d="M6 1 L6 0.5 C6 0.367392 6.05268 0.240215 6.14645 0.146447 C6.24021 0.0526784 6.36739 2.22045e-16 6.5 0 C6.63261 2.22045e-16 6.75979 0.0526784 6.85355 0.146447 C6.94732 0.240215 7 0.367392 7 0.5 L7 1 C7 1.13261 6.94732 1.25979 6.85355 1.35355 C6.75979 1.44732 6.63261 1.5 6.5 1.5 C6.36739 1.5 6.24021 1.44732 6.14645 1.35355 C6.05268 1.25979 6 1.13261 6 1 Z M6.5 2.5 C5.70887 2.5 4.93552 2.7346 4.27772 3.17412 C3.61992 3.61365 3.10723 4.23836 2.80448 4.96927 C2.50173 5.70017 2.42252 6.50444 2.57686 7.28036 C2.7312 8.05628 3.11216 8.76902 3.67157 9.32843 C4.23098 9.88784 4.94371 10.2688 5.71964 10.4231 C6.49556 10.5775 7.29983 10.4983 8.03073 10.1955 C8.76164 9.89277 9.38635 9.38008 9.82588 8.72228 C10.2654 8.06448 10.5 7.29113 10.5 6.5 C10.4988 5.43949 10.077 4.42275 9.32715 3.67285 C8.57725 2.92296 7.56051 2.50116 6.5 2.5 Z M2.14625 2.85375 C2.24007 2.94757 2.36732 3.00028 2.5 3.00028 C2.63268 3.00028 2.75993 2.94757 2.85375 2.85375 C2.94757 2.75993 3.00028 2.63268 3.00028 2.5 C3.00028 2.36732 2.94757 2.24007 2.85375 2.14625 L2.35375 1.64625 C2.25993 1.55243 2.13268 1.49972 2 1.49972 C1.86732 1.49972 1.74007 1.55243 1.64625 1.64625 C1.55243 1.74007 1.49972 1.86732 1.49972 2 C1.49972 2.13268 1.55243 2.25993 1.64625 2.35375 L2.14625 2.85375 Z M2.14625 10.1462 L1.64625 10.6462 C1.55243 10.7401 1.49972 10.8673 1.49972 11 C1.49972 11.1327 1.55243 11.2599 1.64625 11.3538 C1.74007 11.4476 1.86732 11.5003 2 11.5003 C2.13268 11.5003 2.25993 11.4476 2.35375 11.3538 L2.85375 10.8538 C2.90021 10.8073 2.93706 10.7521 2.9622 10.6914 C2.98734 10.6308 3.00028 10.5657 3.00028 10.5 C3.00028 10.4343 2.98734 10.3692 2.9622 10.3086 C2.93706 10.2479 2.90021 10.1927 2.85375 10.1462 C2.8073 10.0998 2.75214 10.0629 2.69145 10.0378 C2.63075 10.0127 2.5657 9.99972 2.5 9.99972 C2.4343 9.99972 2.36925 10.0127 2.30855 10.0378 C2.24786 10.0629 2.19271 10.0998 2.14625 10.1462 Z M10.5 3 C10.5657 3.00005 10.6307 2.98716 10.6914 2.96207 C10.7521 2.93697 10.8073 2.90017 10.8538 2.85375 L11.3538 2.35375 C11.4476 2.25993 11.5003 2.13268 11.5003 2 C11.5003 1.86732 11.4476 1.74007 11.3538 1.64625 C11.2599 1.55243 11.1327 1.49972 11 1.49972 C10.8673 1.49972 10.7401 1.55243 10.6462 1.64625 L10.1462 2.14625 C10.0762 2.21618 10.0286 2.3053 10.0092 2.40235 C9.98991 2.49939 9.99981 2.59998 10.0377 2.6914 C10.0756 2.78281 10.1397 2.86092 10.222 2.91586 C10.3043 2.9708 10.4011 3.00008 10.5 3 Z M10.8538 10.1462 C10.7599 10.0524 10.6327 9.99972 10.5 9.99972 C10.3673 9.99972 10.2401 10.0524 10.1462 10.1462 C10.0524 10.2401 9.99972 10.3673 9.99972 10.5 C9.99972 10.6327 10.0524 10.7599 10.1462 10.8538 L10.6462 11.3538 C10.6927 11.4002 10.7479 11.4371 10.8086 11.4622 C10.8692 11.4873 10.9343 11.5003 11 11.5003 C11.0657 11.5003 11.1308 11.4873 11.1914 11.4622 C11.2521 11.4371 11.3073 11.4002 11.3538 11.3538 C11.4002 11.3073 11.4371 11.2521 11.4622 11.1914 C11.4873 11.1308 11.5003 11.0657 11.5003 11 C11.5003 10.9343 11.4873 10.8692 11.4622 10.8086 C11.4371 10.7479 11.4002 10.6927 11.3538 10.6462 L10.8538 10.1462 Z M1 6 L0.5 6 C0.367392 6 0.240215 6.05268 0.146447 6.14645 C0.0526784 6.24021 4.44089e-16 6.36739 0 6.5 C2.22045e-16 6.63261 0.0526784 6.75979 0.146447 6.85355 C0.240215 6.94732 0.367392 7 0.5 7 L1 7 C1.13261 7 1.25979 6.94732 1.35355 6.85355 C1.44732 6.75979 1.5 6.63261 1.5 6.5 C1.5 6.36739 1.44732 6.24021 1.35355 6.14645 C1.25979 6.05268 1.13261 6 1 6 Z M6.5 11.5 C6.36739 11.5 6.24021 11.5527 6.14645 11.6464 C6.05268 11.7402 6 11.8674 6 12 L6 12.5 C6 12.6326 6.05268 12.7598 6.14645 12.8536 C6.24021 12.9473 6.36739 13 6.5 13 C6.63261 13 6.75979 12.9473 6.85355 12.8536 C6.94732 12.7598 7 12.6326 7 12.5 L7 12 C7 11.8674 6.94732 11.7402 6.85355 11.6464 C6.75979 11.5527 6.63261 11.5 6.5 11.5 Z M12.5 6 L12 6 C11.8674 6 11.7402 6.05268 11.6464 6.14645 C11.5527 6.24021 11.5 6.36739 11.5 6.5 C11.5 6.63261 11.5527 6.75979 11.6464 6.85355 C11.7402 6.94732 11.8674 7 12 7 L12.5 7 C12.6326 7 12.7598 6.94732 12.8536 6.85355 C12.9473 6.75979 13 6.63261 13 6.5 C13 6.36739 12.9473 6.24021 12.8536 6.14645 C12.7598 6.05268 12.6326 6 12.5 6 Z" fill="#ffffff"/></svg>
                </div>
                <svg style={{ position: "absolute", left: "2px", top: "4px", width: "24px", height: "24px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 2.851 3.2)" d="M17.9497 9.9 L18.9441 10.0056 C18.976 9.7052 18.8704 9.40649 18.6568 9.19289 C18.4432 8.97929 18.1445 8.87369 17.8441 8.90559 L17.9497 9.9 Z M8.04969 0 L9.0441 0.10559 C9.07599 -0.194798 8.9704 -0.493506 8.75679 -0.707107 C8.54319 -0.920707 8.24449 -1.02631 7.9441 -0.99441 L8.04969 0 Z M17.9497 9.9 L17.8441 8.90559 C16.6576 9.03158 15.4579 8.89056 14.3329 8.49287 L13.9996 9.43569 L13.6663 10.3785 C15.0725 10.8756 16.5721 11.0519 18.0553 10.8944 L17.9497 9.9 Z M13.9996 9.43569 L14.3329 8.49287 C13.208 8.09518 12.1862 7.45088 11.3425 6.60717 L10.6354 7.31427 L9.92831 8.02138 C10.9829 9.07602 12.2601 9.88139 13.6663 10.3785 L13.9996 9.43569 Z M10.6354 7.31427 L11.3425 6.60717 C10.4988 5.76346 9.85451 4.7417 9.45682 3.61674 L8.514 3.95004 L7.57118 4.28335 C8.0683 5.68955 8.87367 6.96674 9.92831 8.02138 L10.6354 7.31427 Z M8.514 3.95004 L9.45682 3.61674 C9.05913 2.49178 8.91811 1.29211 9.0441 0.10559 L8.04969 0 L7.05528 -0.10559 C6.89779 1.37756 7.07406 2.87715 7.57118 4.28335 L8.514 3.95004 Z M8.04969 0 L7.9441 -0.99441 C6.06685 -0.795076 4.28436 -0.0684364 2.80278 1.10148 L3.4225 1.8863 L4.04222 2.67112 C5.22749 1.73519 6.65348 1.15388 8.15528 0.99441 L8.04969 0 Z M3.4225 1.8863 L2.80278 1.10148 C1.32119 2.27139 0.201017 3.83679 -0.428194 5.61665 L0.514625 5.94996 L1.45744 6.28326 C1.96081 4.85937 2.85695 3.60705 4.04222 2.67112 L3.4225 1.8863 Z M0.514625 5.94996 L-0.428194 5.61665 C-1.05741 7.39651 -1.16996 9.31812 -0.752832 11.1593 L0.222451 10.9383 L1.19773 10.7174 C0.864034 9.24443 0.954075 7.70715 1.45744 6.28326 L0.514625 5.94996 Z M0.222451 10.9383 L-0.752832 11.1593 C-0.335707 13.0004 0.594054 14.6859 1.92893 16.0208 L2.63604 15.3136 L3.34315 14.6065 C2.27524 13.5386 1.53143 12.1903 1.19773 10.7174 L0.222451 10.9383 Z M2.63604 15.3136 L1.92893 16.0208 C3.26381 17.3556 4.94928 18.2854 6.79042 18.7025 L7.01138 17.7272 L7.23234 16.752 C5.75942 16.4183 4.41105 15.6744 3.34315 14.6065 L2.63604 15.3136 Z M7.01138 17.7272 L6.79042 18.7025 C8.63157 19.1196 10.5532 19.0071 12.333 18.3779 L11.9997 17.4351 L11.6664 16.4922 C10.2425 16.9956 8.70525 17.0857 7.23234 16.752 L7.01138 17.7272 Z M11.9997 17.4351 L12.333 18.3779 C14.1129 17.7487 15.6783 16.6285 16.8482 15.1469 L16.0634 14.5272 L15.2786 13.9075 C14.3426 15.0927 13.0903 15.9889 11.6664 16.4922 L11.9997 17.4351 Z M16.0634 14.5272 L16.8482 15.1469 C18.0181 13.6653 18.7448 11.8828 18.9441 10.0056 L17.9497 9.9 L16.9553 9.79441 C16.7958 11.2962 16.2145 12.7222 15.2786 13.9075 L16.0634 14.5272 Z" fill="#000000"/></svg>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: "20px", top: "22px", width: "156px", height: "29px", display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <HomeSolid size={14} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#b3b3b3", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "38px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#b3b3b3" }}>Home</p>
            </div>
            <div style={{ width: "14px", height: "14px", flexShrink: 0, position: "relative" }}>
              <ChevronRight size={14} strokeWidth={2.57} style={{ position: "absolute", left: "0px", top: "0px", width: "14px", height: "14px", color: "#686765", display: "block", flexShrink: 0 }} />
            </div>
            <div style={{ flexShrink: 0, borderRadius: "6px", background: "#f7f7f7", display: "flex", flexDirection: "row", padding: "4px 10px 4px 10px", gap: "10px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "58px", lineHeight: "21px", fontFamily: "'Geist'", fontSize: "16px", fontWeight: 400, color: "#2d2d2d", letterSpacing: "0.02em" }}>Activity</p>
            </div>
          </div>
        </div>
        <svg style={{ position: "absolute", left: "247px", top: "72px", width: "1193px", height: "1px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="1193" height="1" viewBox="0 0 1193 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L1193 0 L1193 -0.5 L1193 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "96px", width: "365px", height: "60px", display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "93px", lineHeight: "36px", fontFamily: "'Geist'", fontSize: "28px", fontWeight: 400, color: "#000000", letterSpacing: "-0.02em" }}>Activity</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "365px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#828282" }}>Thu 17 Dec · 11 events since yesterday · 1 needs attention</p>
      </div>
      <div style={{ position: "absolute", left: "1081px", top: "102px", width: "339px", height: "34px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Download size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "44px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Export</p>
        </div>
        <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "#f2f1ed", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Filter size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "53px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Filter · 3</p>
        </div>
        <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Check size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "86px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Mark all read</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "180px", width: "485px", height: "29.5px", display: "flex", flexDirection: "row", gap: "20px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "18px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>All</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "10px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>11</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px", background: "#171717" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "65px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#9d9d9d" }}>AI actions</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>3</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "74px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#9d9d9d" }}>Campaigns</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>4</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#9d9d9d" }}>Team</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>2</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#9d9d9d" }}>Workflows</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>2</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: "876px", top: "176px", width: "220px", height: "32px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 4px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Search size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#979797", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#979797" }}>Search activity</p>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "224px", width: "828px", height: "700px", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "828px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "2px 12px 6px 12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "110px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#9d9d9d" }}>Today · Thu 17 Dec</p>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "334px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Priya Shah</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" scheduled 9 posts for "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Holiday Gift Guide</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "223px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Campaigns · Instagram · 18 Dec – 24 Dec</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Calendar size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#4a6cf7", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Scheduled</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>11:20</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/27a8497d5cb712a39a846f3d49443b8283852dca.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "317px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Maya Chen</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" commented on "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Webinar landing copy</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "242px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Team · “Can we lead with the 3 takeaways?”</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#171717"/></svg>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>11:02</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#f2f1ed", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <GitMerge size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "322px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{"Workflow "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Repurpose blog → posts</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" failed at step 4"}</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "253px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Workflows · LinkedIn token expired · run 5 of 5</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <AlertTriangle size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0483e", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Failed</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#171717"/></svg>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>10:30</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/1173f0775d4f6c2c6c7caf725e2ec6d6ed6aca1d.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "396px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Leo Park</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" raised "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Retargeting — Cart</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" budget $4,000 → $5,000"}</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "181px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Campaigns · Meta · $3,860 spent</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>10:05</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/e315784949efca620db678761bac77b9ff2a218a.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "287px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Year-in-Review Email</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" sent to "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>1,284 contacts</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "184px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Campaigns · Email · by Noah Silva</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Sent</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>09:40</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "8px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "322px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Nuvio AI</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" generated "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>6 Story creatives</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" for Ava Ross"}</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "205px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>AI actions · Spring Launch · 72 credits</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#7a5af5", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Ready</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>09:12</p>
          </div>
        </div>
        <div style={{ width: "828px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "14px 12px 6px 12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "140px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#9d9d9d" }}>Yesterday · Wed 16 Dec</p>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#f2f1ed", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <GitMerge size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "390px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{"Workflow "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>New trial → welcome email</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" sent 3 welcome emails"}</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "202px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Workflows · Trigger: new trial · 3 runs</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "48px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Success</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>17:42</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "8px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "312px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Nuvio AI</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" drafted "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Spring Launch — Creative Brief</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "188px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>AI actions · for Ava Ross · 8 credits</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Clock size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0a325", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>In review</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>16:24</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "347px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Ava Ross</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" moved "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Customer Stories Series</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" to In review"}</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "171px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Campaigns · YouTube · 4 videos</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>15:10</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "8px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={18} strokeWidth={1.51} style={{ width: "18px", height: "18px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "381px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Nuvio AI</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" wrote 4 emails for "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Spring Launch — Email Nurture</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "259px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>AI actions · requested by Noah Silva · 24 credits</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Pencil size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#9d9d9d", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Draft</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>14:02</p>
          </div>
        </div>
        <div style={{ width: "828px", height: "58px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 12px 1px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/63b34bcbe88cb3afc827e166a24519b6172ba3c0.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "32px", height: "32px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "289px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Daniel Kim</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#5c5b61" }}>{" approved "}</span>
              <span style={{ fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Holiday Gift Guide brief</span>
            </p>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "142px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Team · Brief by Priya Shah</p>
          </div>
          <div style={{ height: "24px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "54px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Approved</p>
          </div>
          <div style={{ width: "52px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist Mono'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>11:45</p>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "1120px", top: "180px", width: "300px", height: "220px", borderRadius: "12px", background: "#f9f9f9", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "16px 18px 0px 18px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "120px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#9d9d9d" }}>AI actions this week</p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "34px", fontFamily: "'Geist'", fontSize: "26px", fontWeight: 400, color: "#1c1b20", letterSpacing: "-0.02em" }}>64</p>
            <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 7px 0px 5px", gap: "3px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <TrendingUp size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "27px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#2d2d2d" }}>+18%</p>
            </div>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "156px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#828282" }}>14 – 17 Dec · vs 54 last week</p>
        </div>
        <div style={{ alignSelf: "stretch", flex: "1 1 0", minHeight: 0, flexShrink: 0, display: "flex", flexDirection: "column", padding: "10px 18px 16px 18px", justifyContent: "flex-end", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "264px", height: "99px", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "0px", top: "49.5px", width: "10px", height: "49.5px", borderRadius: "5px", background: "linear-gradient(180deg, #f1f0ec 0%, #e3e1da 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.8)" }} />
            <div style={{ position: "absolute", left: "42.33px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "42.33px", top: "88px", width: "10px", height: "11px", borderRadius: "5px", background: "linear-gradient(180deg, #f1f0ec 0%, #e3e1da 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.8)" }} />
            <div style={{ position: "absolute", left: "84.67px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "84.67px", top: "89px", width: "10px", height: "10px", borderRadius: "5px", background: "linear-gradient(180deg, #f1f0ec 0%, #e3e1da 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.8)" }} />
            <div style={{ position: "absolute", left: "127px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "127px", top: "22px", width: "10px", height: "77px", borderRadius: "5px", background: "linear-gradient(180deg, #f1f0ec 0%, #e3e1da 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.8)" }} />
            <div style={{ position: "absolute", left: "169.33px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "169.33px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "linear-gradient(180deg, #f1f0ec 0%, #e3e1da 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.8)" }} />
            <div style={{ position: "absolute", left: "211.67px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "211.67px", top: "5.5px", width: "10px", height: "93.5px", borderRadius: "5px", background: "linear-gradient(180deg, #f1f0ec 0%, #e3e1da 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.8)" }} />
            <div style={{ position: "absolute", left: "254px", top: "0px", width: "10px", height: "99px", borderRadius: "5px", background: "#f7f6f3" }} />
            <div style={{ position: "absolute", left: "254px", top: "16.5px", width: "10px", height: "82.5px", borderRadius: "5px", background: "linear-gradient(180deg, #454545 0%, #141414 100%)", boxShadow: "inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25), inset 0px -1px 1px 0px rgba(0, 0, 0, 0.3), 0px 1px 1px 0px rgba(0, 0, 0, 0.1)" }} />
            <div style={{ position: "absolute", left: "204px", top: "-24px", width: "60px", height: "20px", borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3), 0px 3px 8px -2px rgba(13, 13, 18, 0.08)", display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "44px", lineHeight: "14px", fontFamily: "'Geist'", fontSize: "11px", fontWeight: 500, color: "#171717" }}>15 today</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "1120px", top: "412px", width: "144px", height: "112px", borderRadius: "12px", background: "#f9f9f9", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "16px 18px 0px 18px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <Calendar size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "99px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#9d9d9d" }}>Posts scheduled</p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "34px", fontFamily: "'Geist'", fontSize: "26px", fontWeight: 400, color: "#1c1b20", letterSpacing: "-0.02em" }}>23</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "88px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#828282" }}>9 of them today</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "1276px", top: "412px", width: "144px", height: "112px", borderRadius: "12px", background: "#f9f9f9", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "16px 18px 0px 18px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <AlertTriangle size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#9d9d9d" }}>Failed runs</p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "10px", lineHeight: "34px", fontFamily: "'Geist'", fontSize: "26px", fontWeight: 400, color: "#1c1b20", letterSpacing: "-0.02em" }}>1</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "89px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#828282" }}>31 of 32 runs ok</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "1120px", top: "536px", width: "300px", height: "162px", borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "18px 18px 18px 18px", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "105px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Needs attention</p>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "32px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "rgba(224, 72, 62, 0.1)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <AlertTriangle size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#d23d33", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "147px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Repurpose blog → posts</p>
            <p style={{ width: "222px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>LinkedIn token expired at 10:30. 1 post is waiting.</p>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <svg style={{ width: "16px", height: "16px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 4.667 6.667)" d="M0.5 0 C0.5 -0.276142 0.276142 -0.5 0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 L0 0 L0.5 0 Z M-0.5 4.66667 C-0.5 4.94281 -0.276142 5.16667 0 5.16667 C0.276142 5.16667 0.5 4.94281 0.5 4.66667 L0 4.66667 L-0.5 4.66667 Z M0 0 L-0.5 0 L-0.5 4.66667 L0 4.66667 L0.5 4.66667 L0.5 0 L0 0 Z" fill="#a1a1a1"/><path transform="matrix(1 0 0 1 7.333 6.667)" d="M-0.5 4.66667 C-0.5 4.94281 -0.276142 5.16667 0 5.16667 C0.276142 5.16667 0.5 4.94281 0.5 4.66667 L0 4.66667 L-0.5 4.66667 Z M3.5 4.66667 C3.5 4.94281 3.72386 5.16667 4 5.16667 C4.27614 5.16667 4.5 4.94281 4.5 4.66667 L4 4.66667 L3.5 4.66667 Z M0.5 0 C0.5 -0.276142 0.276142 -0.5 0 -0.5 C-0.276142 -0.5 -0.5 -0.276142 -0.5 0 L0 0 L0.5 0 Z M0 2 L-0.5 2 L-0.5 4.66667 L0 4.66667 L0.5 4.66667 L0.5 2 L0 2 Z M0 2 L0.5 2 C0.5 1.14281 1.14281 0.5 2 0.5 L2 0 L2 -0.5 C0.590524 -0.5 -0.5 0.590524 -0.5 2 L0 2 Z M2 0 L2 0.5 C2.85719 0.5 3.5 1.14281 3.5 2 L4 2 L4.5 2 C4.5 0.590524 3.40948 -0.5 2 -0.5 L2 0 Z M4 2 L3.5 2 L3.5 4.66667 L4 4.66667 L4.5 4.66667 L4.5 2 L4 2 Z M0 2 L0.5 2 L0.5 0 L0 0 L-0.5 0 L-0.5 2 L0 2 Z" fill="#a1a1a1"/><path transform="matrix(1 0 0 1 4.533 4.333)" d="M0.2 0.7 C0.476142 0.7 0.7 0.476142 0.7 0.2 C0.7 -0.0761422 0.476142 -0.3 0.2 -0.3 L0.2 0.2 L0.2 0.7 Z M0.133333 -0.3 C-0.142809 -0.3 -0.366667 -0.0761422 -0.366667 0.2 C-0.366667 0.476142 -0.142809 0.7 0.133333 0.7 L0.133333 0.2 L0.133333 -0.3 Z M0.2 0.2 L0.2 -0.3 L0.133333 -0.3 L0.133333 0.2 L0.133333 0.7 L0.2 0.7 L0.2 0.2 Z M0.333333 0.2 L-0.166667 0.2 C-0.166667 0.0487831 -0.0935595 -0.047153 -0.066386 -0.0785071 C-0.0349253 -0.114808 -0.00737592 -0.132003 0.00108579 -0.13708 C0.0120604 -0.143665 0.022447 -0.148418 0.0345947 -0.152467 C0.041549 -0.154785 0.0770414 -0.166667 0.133333 -0.166667 L0.133333 0.333333 L0.133333 0.833333 C0.28961 0.833333 0.42961 0.771996 0.515581 0.720413 C0.565709 0.690336 0.630759 0.643975 0.689303 0.576424 C0.74356 0.51382 0.833333 0.384551 0.833333 0.2 L0.333333 0.2 Z M0.133333 0.333333 L0.133333 -0.166667 C0.262615 -0.166667 0.350047 -0.10706 0.39522 -0.0618866 C0.440393 -0.0167134 0.5 0.0707179 0.5 0.2 L0 0.2 L-0.5 0.2 C-0.5 0.395949 -0.40706 0.550047 -0.311887 0.64522 C-0.216714 0.740393 -0.0626157 0.833333 0.133333 0.833333 L0.133333 0.333333 Z M0 0.2 L0.5 0.2 C0.5 0.213333 0.496667 0.276666 0.441667 0.35 C0.384314 0.42647 0.276471 0.5 0.133333 0.5 L0.133333 0 L0.133333 -0.5 C-0.333334 -0.5 -0.5 -0.0666654 -0.5 0.2 L0 0.2 Z M0.133333 0 L0.133333 0.5 C0.0746203 0.5 0.0342831 0.4872 0.0147104 0.479744 C-0.00851641 0.470895 -0.0315784 0.458383 -0.0540143 0.440434 C-0.101607 0.40236 -0.166667 0.319206 -0.166667 0.2 L0.333333 0.2 L0.833333 0.2 C0.833333 -0.0525391 0.701607 -0.235694 0.570681 -0.340434 C0.455592 -0.432505 0.298286 -0.5 0.133333 -0.5 L0.133333 0 Z" fill="#a1a1a1"/><path transform="matrix(1 0 0 1 2 2)" d="M0 6 L0.5 6 C0.5 4.58641 0.501007 3.55835 0.604078 2.77343 C0.705779 1.99894 0.89821 1.54223 1.22022 1.22022 L0.866667 0.866667 L0.513113 0.513113 C-0.0315428 1.05777 -0.272445 1.76773 -0.387411 2.64324 C-0.501007 3.50831 -0.5 4.61359 -0.5 6 L0 6 Z M0.866667 0.866667 L1.22022 1.22022 C1.54223 0.89821 1.99894 0.705779 2.77343 0.604078 C3.55835 0.501007 4.58641 0.5 6 0.5 L6 0 L6 -0.5 C4.61359 -0.5 3.50831 -0.501007 2.64324 -0.387411 C1.76773 -0.272445 1.05777 -0.0315428 0.513113 0.513113 L0.866667 0.866667 Z M6 0 L6 0.5 C7.41359 0.5 8.44165 0.501007 9.22657 0.604078 C10.0011 0.705779 10.4578 0.89821 10.7798 1.22022 L11.1333 0.866667 L11.4869 0.513113 C10.9422 -0.0315428 10.2323 -0.272445 9.35676 -0.387411 C8.49169 -0.501007 7.38641 -0.5 6 -0.5 L6 0 Z M11.1333 0.866667 L10.7798 1.22022 C11.1018 1.54223 11.2942 1.99894 11.3959 2.77343 C11.499 3.55835 11.5 4.58641 11.5 6 L12 6 L12.5 6 C12.5 4.61359 12.501 3.50831 12.3874 2.64324 C12.2724 1.76773 12.0315 1.05777 11.4869 0.513113 L11.1333 0.866667 Z M12 6 L11.5 6 C11.5 7.41359 11.499 8.44165 11.3959 9.22657 C11.2942 10.0011 11.1018 10.4578 10.7798 10.7798 L11.1333 11.1333 L11.4869 11.4869 C12.0315 10.9422 12.2724 10.2323 12.3874 9.35676 C12.501 8.49169 12.5 7.38641 12.5 6 L12 6 Z M11.1333 11.1333 L10.7798 10.7798 C10.4578 11.1018 10.0011 11.2942 9.22657 11.3959 C8.44165 11.499 7.41359 11.5 6 11.5 L6 12 L6 12.5 C7.38641 12.5 8.49169 12.501 9.35676 12.3874 C10.2323 12.2724 10.9422 12.0315 11.4869 11.4869 L11.1333 11.1333 Z M6 12 L6 11.5 C4.58641 11.5 3.55835 11.499 2.77343 11.3959 C1.99894 11.2942 1.54223 11.1018 1.22022 10.7798 L0.866667 11.1333 L0.513113 11.4869 C1.05777 12.0315 1.76773 12.2724 2.64324 12.3874 C3.50831 12.501 4.61359 12.5 6 12.5 L6 12 Z M0.866667 11.1333 L1.22022 10.7798 C0.89821 10.4578 0.705779 10.0011 0.604078 9.22657 C0.501007 8.44165 0.5 7.41359 0.5 6 L0 6 L-0.5 6 C-0.5 7.38641 -0.501007 8.49169 -0.387411 9.35676 C-0.272445 10.2323 -0.0315428 10.9422 0.513113 11.4869 L0.866667 11.1333 Z" fill="#a1a1a1"/></svg>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "130px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Reconnect LinkedIn</p>
          </div>
          <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "58px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>View run</p>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "998px", top: "142px", width: "280px", height: "513px", borderRadius: "12px", background: "#ffffff", boxShadow: "0px 1px 1px 0px rgba(0, 0, 0, 0.12), 0px 14px 30px -10px rgba(13, 13, 18, 0.08)", display: "flex", flexDirection: "column", padding: "5px 5px 5px 5px", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", padding: "8px 9px 4px 9px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a6a6a6" }}>People</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#171717", boxShadow: "inset 0 0 0 1px #171717", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "8px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={11} strokeWidth={1.51} style={{ width: "11px", height: "11px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Nuvio AI</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/63b34bcbe88cb3afc827e166a24519b6172ba3c0.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Daniel Kim</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/27a8497d5cb712a39a846f3d49443b8283852dca.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Maya Chen</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/1173f0775d4f6c2c6c7caf725e2ec6d6ed6aca1d.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Leo Park</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#171717", boxShadow: "inset 0 0 0 1px #171717", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Ava Ross</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/e315784949efca620db678761bac77b9ff2a218a.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Noah Silva</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Priya Shah</p>
        </div>
        <div style={{ width: "270px", flexShrink: 0, display: "flex", flexDirection: "column", padding: "4px 0px 4px 0px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", height: "1px", flexShrink: 0, background: "#ebebeb" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", padding: "8px 9px 4px 9px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "26px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#a6a6a6" }}>Type</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#171717", boxShadow: "inset 0 0 0 1px #171717", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>AI actions</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>3</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Campaigns</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>4</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #d4d4d4", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }} />
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Team</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>2</p>
        </div>
        <div style={{ width: "270px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#171717", boxShadow: "inset 0 0 0 1px #171717", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          </div>
          <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Workflows</p>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>2</p>
        </div>
        <div style={{ width: "270px", flexShrink: 0, display: "flex", flexDirection: "column", padding: "4px 0px 4px 0px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", height: "1px", flexShrink: 0, background: "#ebebeb" }} />
        </div>
        <div style={{ width: "270px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "6px 9px 6px 9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>Clear all</p>
          </div>
          <div style={{ height: "28px", flexShrink: 0, borderRadius: "100px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 14px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "97px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Show 5 events</p>
          </div>
        </div>
      </div>
    </div>
  );
}
