// Briefs page, template picker (nuvio, Templates) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Fonts: Geist. Icons: Ingot Icons.
import { Bell, Calendar, Check, ChevronDown, ChevronRight, CircleCheck, Clock, Command, Ellipsis, LayoutGrid, Link, List, ListCheck, Mail, Megaphone, MessagesSquare, Pencil, Photo, Plus, Rocket, Search, Share, Sparkles, Template, Typography, X } from "ingotui-icons/react/stroke-rounded";
import { Activity as ActivitySolid, Circle as CircleSolid, Documents as DocumentsSolid, FileEdit as FileEditSolid, GitMerge as GitMergeSolid, Home as HomeSolid, Megaphone as MegaphoneSolid, Photo as PhotoSolid, Plug as PlugSolid, Settings as SettingsSolid, Template as TemplateSolid } from "ingotui-icons/react/solid";

export function BriefsPageTemplatePicker() {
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
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <ActivitySolid size={16} strokeWidth={3.38} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "51px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Activity</p>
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
              <div style={{ position: "absolute", left: "12px", top: "2px", width: "210px", height: "30px", borderRadius: "10px", background: "#f2f1ed", boxShadow: "inset 0 0 0 1px #f2f1ed" }} />
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box", position: "relative" }}>
                <FileEditSolid size={16} strokeWidth={2.25} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "39px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>Briefs</p>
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
                  <Bell size={19.2} strokeWidth={1.6} style={{ position: "absolute", left: "6.4px", top: "6.22px", width: "19.2px", height: "20.4px", color: "#686765", display: "block", flexShrink: 0 }} />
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
          <div style={{ position: "absolute", left: "20px", top: "22px", width: "143px", height: "29px", display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <HomeSolid size={14} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#b3b3b3", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "38px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#b3b3b3" }}>Home</p>
            </div>
            <div style={{ width: "14px", height: "14px", flexShrink: 0, position: "relative" }}>
              <ChevronRight size={14} strokeWidth={2.57} style={{ position: "absolute", left: "0px", top: "0px", width: "14px", height: "14px", color: "#686765", display: "block", flexShrink: 0 }} />
            </div>
            <div style={{ flexShrink: 0, borderRadius: "6px", background: "#f7f7f7", display: "flex", flexDirection: "row", padding: "4px 10px 4px 10px", gap: "10px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "center", whiteSpace: "pre", minWidth: "45px", lineHeight: "21px", fontFamily: "'Geist'", fontSize: "16px", fontWeight: 400, color: "#2d2d2d", letterSpacing: "0.02em" }}>Briefs</p>
            </div>
          </div>
        </div>
        <svg style={{ position: "absolute", left: "247px", top: "72px", width: "1193px", height: "1px", display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="1193" height="1" viewBox="0 0 1193 1" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M0 -0.5 L0 0 L1193 0 L1193 -0.5 L1193 -1 L0 -1 L0 -0.5 Z" fill="#ebebeb"/></svg>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "96px", width: "280px", height: "60px", display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "72px", lineHeight: "36px", fontFamily: "'Geist'", fontSize: "28px", fontWeight: 400, color: "#000000", letterSpacing: "-0.02em" }}>Briefs</p>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "280px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#828282" }}>16 briefs · 4 in review · 7 approved · 5 drafts</p>
      </div>
      <div style={{ position: "absolute", left: "1186px", top: "102px", width: "234px", height: "34px", display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "#f2f1ed", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Template size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "68px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Templates</p>
        </div>
        <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
          <Plus size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "64px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>New brief</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "180px", width: "340px", height: "32px", borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 4px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <Search size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#979797", display: "block" }} />
        <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#979797" }}>Search briefs</p>
        <div style={{ height: "26px", flexShrink: 0, borderRadius: "7px", background: "#fafafa", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "6px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#555555" }}>/</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "228px", width: "247px", height: "29.5px", display: "flex", flexDirection: "row", gap: "20px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "18px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>All</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>16</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px", background: "#171717" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "59px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#9d9d9d" }}>In review</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>4</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px" }} />
        </div>
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "41px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#9d9d9d" }}>Drafts</p>
            <div style={{ height: "18px", flexShrink: 0, borderRadius: "7px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 7px 0px 7px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>5</p>
            </div>
          </div>
          <div style={{ alignSelf: "stretch", height: "1.5px", flexShrink: 0, borderRadius: "1px" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: "268px", top: "272px", width: "340px", height: "574px", display: "flex", flexDirection: "column", gap: "2px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, borderRadius: "10px", background: "#f2f1ed", boxShadow: "inset 0 0 0 1px #e9e7e1", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Spring Launch — Creative Brief</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Clock size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0a325", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>In review</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "128px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Ava · Edited 25 min ago</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/e315784949efca620db678761bac77b9ff2a218a.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Spring Launch — Email Nurture copy</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Pencil size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#9d9d9d", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Draft</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "139px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Noah · Edited today, 10:12</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/27a8497d5cb712a39a846f3d49443b8283852dca.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Webinar landing copy</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Pencil size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#9d9d9d", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Draft</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "122px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Maya · Comment 11:02</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Holiday Gift Guide brief</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "54px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Approved</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "76px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Priya · 28 Nov</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Customer Stories — Video brief</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Clock size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0a325", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>In review</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Ava · 15 Dec</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/1173f0775d4f6c2c6c7caf725e2ec6d6ed6aca1d.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>New Year Reset Promo brief</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "54px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Approved</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Leo · 12 Dec</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/1173f0775d4f6c2c6c7caf725e2ec6d6ed6aca1d.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Retargeting — Cart refresh</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <CircleCheck size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#2f9e6b", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "54px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Approved</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "61px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Leo · 9 Dec</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>TikTok Creator Collab outline</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Pencil size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#9d9d9d", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Draft</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "68px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Priya · 8 Dec</p>
            </div>
          </div>
        </div>
        <div style={{ width: "340px", height: "62px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: "0px", top: "0px", width: "28px", height: "28px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ width: "276px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#1c1b20" }}>Q1 Brand Refresh — Discovery</p>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <Pencil size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#9d9d9d", display: "block" }} />
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "29px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>Draft</p>
              </div>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "61px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Ava · 4 Dec</p>
            </div>
          </div>
        </div>
      </div>
      <p style={{ position: "absolute", left: "280px", top: "860px", margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "208px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Showing 9 of 16 · sorted by last edited</p>
      <div style={{ position: "absolute", left: "628px", top: "180px", width: "792px", height: "818px", borderRadius: "20px", background: "#fafafa", boxShadow: "0px 1px 1px 0px rgba(0, 0, 0, 0.12)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "3px", top: "3px", width: "786px", height: "772px", borderRadius: "17px", background: "#ffffff", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ alignSelf: "stretch", height: "52px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 14px 1px 14px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ height: "28px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "32px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Body</p>
              <ChevronDown size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
            </div>
            <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Typography size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
            <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <List size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
            <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <ListCheck size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
            <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Link size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
            <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Photo size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
            </div>
            <div style={{ width: "1px", height: "18px", flexShrink: 0, background: "#ebebeb", boxShadow: "1px 0px 0px 0px #ffffff" }} />
            <div style={{ height: "28px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <Sparkles size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "77px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Ask Nuvio AI</p>
            </div>
            <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "-4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "24px", height: "24px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
              </div>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/63b34bcbe88cb3afc827e166a24519b6172ba3c0.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative", marginLeft: "-4px" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "24px", height: "24px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
              </div>
              <div style={{ width: "24px", height: "24px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative", marginLeft: "-4px" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "24px", height: "24px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
              </div>
            </div>
            <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <MessagesSquare size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "9px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>3</p>
            </div>
            <div style={{ height: "30px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Share size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Share</p>
            </div>
            <div style={{ width: "28px", height: "28px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Ellipsis size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#a1a1a1", display: "block" }} />
            </div>
          </div>
          <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "22px 44px 0px 44px", gap: "18px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "356px", lineHeight: "34px", fontFamily: "'Geist'", fontSize: "26px", fontWeight: 400, color: "#000000", letterSpacing: "-0.02em" }}>Spring Launch — Creative Brief</p>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "28px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "37px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Owner</p>
                  <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <div style={{ width: "18px", height: "18px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
                      <div style={{ position: "absolute", left: "0px", top: "0px", width: "18px", height: "18px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
                    </div>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "56px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#2d2d2d" }}>Ava Ross</p>
                  </div>
                </div>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "36px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Status</p>
                  <div style={{ height: "20px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.3)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 7px", gap: "5px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <Clock size={13} style={{ width: "13px", height: "13px", flexShrink: 0, color: "#e0a325", display: "block" }} />
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#2d2d2d" }}>In review</p>
                  </div>
                </div>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Project</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "88px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Spring Launch</p>
                </div>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Go-live</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>3 Mar 2027</p>
                </div>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Budget</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "54px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>$24,000</p>
                </div>
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "5px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "68px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Sign-off due</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>6 Jan 2027</p>
                </div>
              </div>
            </div>
            <div style={{ alignSelf: "stretch", height: "1px", flexShrink: 0, background: "#ebebeb", boxShadow: "0px 1px 0px 0px #ffffff" }} />
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "32px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ width: "333px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "67px", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 500, color: "#000000" }}>Objective</p>
                <p style={{ width: "333px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#2d2d2d", lineHeight: "1.5" }}>Launch the Nuvio Spring ’27 collection on 3 Mar 2027 with one story across paid social, email and the landing page. Target 600 launch-week orders and a 4.0% paid-social CTR.</p>
              </div>
              <div style={{ width: "333px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "66px", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 500, color: "#000000" }}>Audience</p>
                <div style={{ width: "333px", flexShrink: 0, display: "flex", flexDirection: "row", flexWrap: "wrap", rowGap: "6px", columnGap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <div style={{ height: "28px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "106px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Active customers</p>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "23px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>538</p>
                  </div>
                  <div style={{ height: "28px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Trial users</p>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "20px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>412</p>
                  </div>
                  <div style={{ height: "28px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 10px 0px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "96px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#767676" }}>Newsletter only</p>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "23px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>238</p>
                  </div>
                </div>
                <p style={{ width: "333px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#828282", lineHeight: "1.4500000476837158" }}>1,188 of 1,284 contacts. Churn-risk (96) get the Email Nurture only, no paid retargeting.</p>
              </div>
            </div>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "93px", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 500, color: "#000000" }}>Key message</p>
              <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ width: "2px", alignSelf: "stretch", flexShrink: 0, borderRadius: "1px", background: "#171717" }} />
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "485px", lineHeight: "22px", fontFamily: "'Geist'", fontSize: "17px", fontWeight: 400, color: "#171717", letterSpacing: "-0.01em" }}>New season, softer light — pieces made to live in, from 3 March.</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "605px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#828282" }}>Keep headlines under 8 words. Gift Guide — Carousel 02 hit 4.9% CTR with one line and a price badge.</p>
                </div>
              </div>
            </div>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 500, color: "#000000" }}>Deliverables & budget</p>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "87px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Total $24,000</p>
              </div>
              <div style={{ width: "698px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ width: "698px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#f9f9f9", display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ width: "300px", height: "32px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 14px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "67px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#a6a6a6" }}>Deliverable</p>
                  </div>
                  <div style={{ width: "150px", height: "32px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#a6a6a6" }}>Owner</p>
                  </div>
                  <div style={{ width: "120px", height: "32px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "44px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#a6a6a6" }}>Budget</p>
                  </div>
                  <div style={{ width: "128px", height: "32px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 14px 0px 8px", gap: "6px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "24px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 400, color: "#a6a6a6" }}>Due</p>
                  </div>
                </div>
                <div style={{ width: "698px", height: "40px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ width: "300px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "193px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Paid Social — Instagram, TikTok</p>
                  </div>
                  <div style={{ width: "150px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                      <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
                        <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
                      </div>
                      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "65px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#2d2d2d" }}>Priya Shah</p>
                    </div>
                  </div>
                  <div style={{ width: "120px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "51px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>$14,500</p>
                  </div>
                  <div style={{ width: "128px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 14px 0px 8px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "63px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>Live 3 Mar</p>
                  </div>
                </div>
                <div style={{ width: "698px", height: "40px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ width: "300px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "153px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Email Nurture — 4 emails</p>
                  </div>
                  <div style={{ width: "150px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                      <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/e315784949efca620db678761bac77b9ff2a218a.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
                        <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
                      </div>
                      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "65px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#2d2d2d" }}>Noah Silva</p>
                    </div>
                  </div>
                  <div style={{ width: "120px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>$2,500</p>
                  </div>
                  <div style={{ width: "128px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 14px 0px 8px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "83px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>Starts 24 Feb</p>
                  </div>
                </div>
                <div style={{ width: "698px", height: "40px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ width: "300px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "210px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Hero creative set — 6 feed, 6 story</p>
                  </div>
                  <div style={{ width: "150px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                      <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/572a6183892ca2df6e032e2c3c86f59b0f2caa70.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
                        <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
                      </div>
                      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "56px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#2d2d2d" }}>Ava Ross</p>
                    </div>
                  </div>
                  <div style={{ width: "120px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>$4,000</p>
                  </div>
                  <div style={{ width: "128px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 14px 0px 8px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>3 Feb</p>
                  </div>
                </div>
                <div style={{ width: "698px", height: "40px", flexShrink: 0, boxShadow: "inset 0 -1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "0px 0px 1px 0px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                  <div style={{ width: "300px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 14px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "148px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Landing copy + press kit</p>
                  </div>
                  <div style={{ width: "150px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                      <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/27a8497d5cb712a39a846f3d49443b8283852dca.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
                        <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
                      </div>
                      <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "68px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#2d2d2d" }}>Maya Chen</p>
                    </div>
                  </div>
                  <div style={{ width: "120px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 8px 0px 8px", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>$3,000</p>
                  </div>
                  <div style={{ width: "128px", height: "39px", flexShrink: 0, display: "flex", flexDirection: "row", padding: "0px 14px 0px 8px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
                    <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "38px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>17 Feb</p>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "60px", lineHeight: "20px", fontFamily: "'Geist'", fontSize: "15px", fontWeight: 500, color: "#000000" }}>Timeline</p>
              <div style={{ width: "698px", flexShrink: 0, display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <div style={{ width: "174.5px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <svg style={{ width: "162.5px", height: "8px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="162.5" height="8" viewBox="0 0 162.5 8" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M8 4 C8 6.20914 6.20914 8 4 8 C1.79086 8 0 6.20914 0 4 C0 1.79086 1.79086 0 4 0 C6.20914 0 8 1.79086 8 4 Z" fill="#d4d1c8"/><path transform="matrix(1 0 0 1 14 3.5)" d="M0 0 L148.5 0 L148.5 1 L0 1 L0 0 Z" fill="#e4e2dd"/></svg>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "35px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>6 Jan</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "72px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Brief sign-off</p>
                </div>
                <div style={{ width: "174.5px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <svg style={{ width: "162.5px", height: "8px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="162.5" height="8" viewBox="0 0 162.5 8" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M8 4 C8 6.20914 6.20914 8 4 8 C1.79086 8 0 6.20914 0 4 C0 1.79086 1.79086 0 4 0 C6.20914 0 8 1.79086 8 4 Z" fill="#d4d1c8"/><path transform="matrix(1 0 0 1 14 3.5)" d="M0 0 L148.5 0 L148.5 1 L0 1 L0 0 Z" fill="#e4e2dd"/></svg>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "34px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>3 Feb</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "80px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Creatives final</p>
                </div>
                <div style={{ width: "174.5px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <svg style={{ width: "162.5px", height: "8px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="162.5" height="8" viewBox="0 0 162.5 8" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M8 4 C8 6.20914 6.20914 8 4 8 C1.79086 8 0 6.20914 0 4 C0 1.79086 1.79086 0 4 0 C6.20914 0 8 1.79086 8 4 Z" fill="#d4d1c8"/><path transform="matrix(1 0 0 1 14 3.5)" d="M0 0 L148.5 0 L148.5 1 L0 1 L0 0 Z" fill="#e4e2dd"/></svg>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "42px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>24 Feb</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "108px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Email nurture starts</p>
                </div>
                <div style={{ width: "174.5px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <svg style={{ width: "162.5px", height: "8px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="162.5" height="8" viewBox="0 0 162.5 8" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M8 4 C8 6.20914 6.20914 8 4 8 C1.79086 8 0 6.20914 0 4 C0 1.79086 1.79086 0 4 0 C6.20914 0 8 1.79086 8 4 Z" fill="#171717"/></svg>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "70px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>3 Mar 2027</p>
                  <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "40px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>Go-live</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: "14px", top: "779px", width: "764px", height: "34px", display: "flex", flexDirection: "row", gap: "12px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <svg style={{ width: "6px", height: "6px", flexShrink: 0, display: "block", lineHeight: 0, overflow: "visible" }} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="#2f9e6b"/></svg>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "161px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#828282" }}>Saved 25 min ago · Ava Ross</p>
          </div>
          <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "240px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d" }}>642 words · regenerate a section = 8 credits</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: "1363px", top: "860px", width: "41px", height: "24px", borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "2px 7px 2px 2px", gap: "4px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
        <div style={{ width: "20px", height: "20px", flexShrink: 0, borderRadius: "200px", background: "url('https://ingotui.com/library-img/fcd7e60494e98ef4a34b3228a1783b7f500b0df6.png') center / cover no-repeat, linear-gradient(#e0e0e0, #e0e0e0)", boxShadow: "0 0 0 1.5px #ffffff", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", width: "20px", height: "20px", opacity: 0.08, borderRadius: "200px", boxShadow: "inset 0 0 0 0.5px #000000" }} />
        </div>
        <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#171717" }}>2</p>
      </div>
      <div style={{ position: "absolute", left: "0px", top: "0px", width: "1440px", height: "1018px", background: "rgba(13, 13, 18, 0.24)" }} />
      <div style={{ position: "absolute", left: "453px", top: "240px", width: "780px", height: "538px", borderRadius: "20px", background: "#ffffff", boxShadow: "0px 1px 1px 0px rgba(0, 0, 0, 0.12), 0px 24px 48px -12px rgba(13, 13, 18, 0.14)", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", padding: "20px 20px 16px 20px", gap: "14px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "40px", height: "40px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "0px 1px 1px 0px rgba(42, 42, 42, 0.08), 0px 3px 4px -1px rgba(42, 42, 42, 0.14), inset 0px -3px 3px 0px rgba(0, 0, 0, 0.1), inset 0px 3px 3px 0px rgba(255, 255, 255, 0.1), inset 0px 0px 0px 1px rgba(0, 0, 0, 0.2)", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <TemplateSolid size={20} style={{ width: "20px", height: "20px", flexShrink: 0, color: "#171717", display: "block" }} />
          </div>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "178px", lineHeight: "23px", fontFamily: "'Geist'", fontSize: "18px", fontWeight: 500, color: "#000000", letterSpacing: "-0.01em" }}>Start from a template</p>
            <p style={{ alignSelf: "stretch", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#828282", lineHeight: "1.399999976158142" }}>Nuvio AI fills it from your campaign data · 8 credits per brief.</p>
          </div>
          <div style={{ width: "30px", height: "30px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px rgba(232, 232, 232, 0.85)", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <X size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#686765", display: "block" }} />
          </div>
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "row", padding: "4px 20px 20px 20px", gap: "20px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
          <div style={{ width: "168px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "1px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "168px", height: "32px", flexShrink: 0, borderRadius: "10px", background: "#ffffff", boxShadow: "inset 0 0 0 1px #e8e8e8", display: "flex", flexDirection: "row", padding: "1px 4px 1px 10px", gap: "6px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <Search size={14} strokeWidth={1.51} style={{ width: "14px", height: "14px", flexShrink: 0, color: "#979797", display: "block" }} />
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 400, color: "#979797" }}>Search</p>
            </div>
            <div style={{ height: "8px", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }} />
            <div style={{ width: "168px", height: "34px", flexShrink: 0, borderRadius: "8px", background: "#f2f1ed", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#171717" }}>All templates</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "13px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>12</p>
            </div>
            <div style={{ width: "168px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Launch</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>3</p>
            </div>
            <div style={{ width: "168px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Campaign</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>4</p>
            </div>
            <div style={{ width: "168px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Creative</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>2</p>
            </div>
            <div style={{ width: "168px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Email</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "8px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>2</p>
            </div>
            <div style={{ width: "168px", height: "34px", flexShrink: 0, borderRadius: "8px", display: "flex", flexDirection: "row", padding: "0px 9px 0px 9px", gap: "9px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
              <p style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#5c5b61" }}>Social</p>
              <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "5px", lineHeight: "16px", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 500, color: "#a6a6a6" }}>1</p>
            </div>
          </div>
          <div style={{ width: "552px", flexShrink: 0, display: "flex", flexDirection: "row", flexWrap: "wrap", rowGap: "12px", columnGap: "12px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
            <div style={{ width: "176px", flexShrink: 0, borderRadius: "12px", background: "#f2f1ed", boxShadow: "inset 0 0 0 1px #e9e7e1", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <Rocket size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
                  <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
                  <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                  <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                </div>
                <div style={{ position: "absolute", left: "128px", top: "8px", width: "20px", height: "20px", borderRadius: "10px", background: "#171717", display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
                  <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "124px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Product launch brief</p>
                <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Objective, audience, message, timeline</p>
              </div>
            </div>
            <div style={{ width: "176px", flexShrink: 0, borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <Photo size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
                  <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
                  <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                  <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "83px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Creative brief</p>
                <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Concept, formats, brand kit, references</p>
              </div>
            </div>
            <div style={{ width: "176px", flexShrink: 0, borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <Megaphone size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
                  <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
                  <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                  <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "94px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Campaign brief</p>
                <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Goal, channels, budget split, KPIs</p>
              </div>
            </div>
            <div style={{ width: "176px", flexShrink: 0, borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <Mail size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
                  <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
                  <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                  <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "128px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Email sequence brief</p>
                <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Segments, cadence, subject lines</p>
              </div>
            </div>
            <div style={{ width: "176px", flexShrink: 0, borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <Calendar size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
                  <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
                  <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                  <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "126px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Social calendar brief</p>
                <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Pillars, posting slots, approvals</p>
              </div>
            </div>
            <div style={{ width: "176px", flexShrink: 0, borderRadius: "12px", background: "#f9f9f9", display: "flex", flexDirection: "column", padding: "10px 10px 10px 10px", gap: "10px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
              <div style={{ alignSelf: "stretch", height: "92px", flexShrink: 0, borderRadius: "8px", background: "#ffffff", position: "relative" }}>
                <div style={{ position: "absolute", left: "0px", top: "0px", width: "130px", height: "73px", display: "flex", flexDirection: "column", padding: "12px 12px 12px 12px", gap: "6px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                  <LayoutGrid size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#5c5b61", display: "block" }} />
                  <div style={{ width: "106px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#e4e2dd" }} />
                  <div style={{ width: "86px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                  <div style={{ width: "66px", height: "5px", flexShrink: 0, borderRadius: "3px", background: "#ecebe7" }} />
                </div>
              </div>
              <div style={{ alignSelf: "stretch", flexShrink: 0, display: "flex", flexDirection: "column", padding: "0px 2px 2px 2px", gap: "3px", justifyContent: "flex-start", alignItems: "flex-start", boxSizing: "border-box" }}>
                <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "116px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#1c1b20" }}>Landing page copy</p>
                <p style={{ width: "152px", flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre-wrap", fontFamily: "'Geist'", fontSize: "12px", fontWeight: 400, color: "#9d9d9d", lineHeight: "1.399999976158142" }}>Hero, proof, FAQ, CTA blocks</p>
              </div>
            </div>
          </div>
        </div>
        <div style={{ alignSelf: "stretch", flexShrink: 0, background: "#fafafa", boxShadow: "inset 0 1px 0 0 #ebebeb", display: "flex", flexDirection: "row", padding: "15px 20px 14px 20px", gap: "8px", justifyContent: "flex-end", alignItems: "center", boxSizing: "border-box" }}>
          <div style={{ flex: "1 1 0", minWidth: 0, flexShrink: 0, display: "flex", flexDirection: "row", gap: "8px", justifyContent: "flex-start", alignItems: "center", boxSizing: "border-box" }}>
            <div style={{ width: "16px", height: "16px", flexShrink: 0, borderRadius: "5px", background: "#171717", boxShadow: "inset 0 0 0 1px #171717", display: "flex", flexDirection: "row", padding: "1px 1px 1px 1px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
              <Check size={12} style={{ width: "12px", height: "12px", flexShrink: 0, color: "#ffffff", display: "block" }} />
            </div>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "332px", lineHeight: "17px", fontFamily: "'Geist'", fontSize: "13px", fontWeight: 500, color: "#5c5b61" }}>Fill with Spring Launch data (budget, audiences, dates)</p>
          </div>
          <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "#ffffff", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4)", display: "flex", flexDirection: "row", padding: "0px 12px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "46px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#767676" }}>Cancel</p>
          </div>
          <div style={{ height: "34px", flexShrink: 0, borderRadius: "100px", background: "radial-gradient(100% 41.67% at 50% 50%, #000000 0%, #161616 46%, #444444 100%)", boxShadow: "0px 0px 1px 0px rgba(0, 0, 0, 0.4), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.18)", display: "flex", flexDirection: "row", padding: "0px 14px 0px 12px", gap: "6px", justifyContent: "center", alignItems: "center", boxSizing: "border-box" }}>
            <Sparkles size={16} style={{ width: "16px", height: "16px", flexShrink: 0, color: "#ffffff", display: "block" }} />
            <p style={{ flexShrink: 0, margin: 0, textAlign: "left", whiteSpace: "pre", minWidth: "155px", lineHeight: "18px", fontFamily: "'Geist'", fontSize: "14px", fontWeight: 500, color: "#ffffff" }}>Use template · 8 credits</p>
          </div>
        </div>
      </div>
    </div>
  );
}
