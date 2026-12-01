import "server-only";
import { SENDERS, sendMail } from "../mail";

/**
 * The 6-digit sign-in code (better-auth emailOTP, lib/auth.ts). One email for both new and returning people:
 * the same code creates the account or logs in. The code is in the subject so it shows in the inbox preview.
 */
export async function sendSignInCode(email: string, otp: string, minutes: number) {
  const spaced = otp.slice(0, 3) + " " + otp.slice(3);
  const lines = [
    "Enter this code on Ingot UI to continue. It works once and expires in " + minutes + " minutes.",
    "Didn't ask for it? Ignore this email. Nobody can get in without the code.",
  ];
  const html = `<!doctype html><html><body style="margin:0;background:#f6f6f5;font-family:Inter,-apple-system,Segoe UI,Roboto,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:14px;border:1px solid #ececea">
<tr><td style="padding:32px 28px">
<p style="margin:0 0 20px;font-size:15px;font-weight:600;color:#111">Ingot UI</p>
<h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;font-weight:600;color:#111">Your sign-in code</h1>
<p style="margin:0 0 18px;font-size:15px;line-height:1.55;color:#3a3a3a">${lines[0]}</p>
<p style="margin:0 0 18px;padding:16px 0;text-align:center;background:#f4f4f3;border-radius:10px;font-size:32px;line-height:1;font-weight:600;letter-spacing:8px;color:#111;font-family:ui-monospace,SFMono-Regular,Menlo,monospace">${spaced}</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#8a8a8a">${lines[1]}</p>
</td></tr></table></td></tr></table></body></html>`;
  return sendMail({
    to: email,
    from: SENDERS.support,
    subject: `${otp} is your Ingot UI code`,
    text: `Your Ingot UI sign-in code: ${spaced}\n\n${lines.join("\n\n")}\n\nIngot UI`,
    html,
  });
}
