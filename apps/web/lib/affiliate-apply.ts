/** Choices on the /affiliates application form; the API (app/api/affiliates/apply) checks against the same lists. */
export const PLATFORMS = ["X (Twitter)", "YouTube", "LinkedIn", "Instagram", "TikTok", "Newsletter or blog", "Community (Discord, Slack, Reddit)", "Agency or clients", "Other"] as const;
export const AUDIENCES = ["Under 1,000", "1,000 to 10,000", "10,000 to 50,000", "50,000 to 250,000", "Over 250,000"] as const;
export const WHO = ["Designers", "Developers", "Founders and indie hackers", "Agencies", "Students", "Mixed"] as const;
