/**
 * Wall of love: real posts about Ingot UI on X, copied word for word (never edited, never invented).
 * Each one links to the original post so anyone can check it. Avatars and media are saved in public/wall/.
 * To add one: copy the post text exactly, the handle, the status id and the date, and save the avatar as
 * public/wall/<handle>.jpg (the 400x400 version of their X profile picture).
 */
export type LovePost = {
  handle: string;
  name: string;
  id: string; // X status id
  date: string; // ISO date the post went up
  text: string;
  /** a picture the post itself carried (a screenshot or a video frame), saved in public/wall/ */
  media?: string;
  /** shown large at the top */
  featured?: boolean;
  /** their X profile picture: a path in public/wall/, an https link, or a small data URL pasted in admin */
  avatar?: string;
};

export const LOVE: LovePost[] = [
  { handle: "eeraybe", name: "Eray Bektaş", id: "2127810554039570753", date: "2026-12-01", featured: true, text: "the best decision I've made lately was to use ingotui instead of having AI design the panel by having it revise it 50 times" },
  { handle: "johnkat_Mj", name: "Johnkat Mj", id: "2125212248272674999", date: "2026-11-24", featured: true, media: "/wall/johnkat-analytics.jpg", text: "Analytics page built with TanStack Start + React Aria + TanStack Charts...\nDesign by @jubayer6910 ( from @ingotui )" },
  { handle: "Hancheng823538", name: "Porcelain", id: "2123688989857337371", date: "2026-11-20", text: "Already using it—a great website!" },
  { handle: "uxuimahsa", name: "Mahsa Shokrzadeh", id: "2127360300106109329", date: "2026-11-30", text: "Handling this amount of complex data without overwhelming the user is really tough. It's well structured" },
  { handle: "ibedevesh", name: "Devesh", id: "2127267409266712836", date: "2026-11-30", text: "the status pills are doing all the work here. you can read the whole table without reading a single row" },
  { handle: "anggastudio_", name: "Angga Pratama", id: "2125164364521234545", date: "2026-11-24", text: "Neat. I will use this on my project" },
  { handle: "mrterrycarson", name: "Terry Carson", id: "2127603340444148041", date: "2026-12-01", text: "This is a really clean design. Thanks for open-sourcing it for everyone." },
  { handle: "hey_emmah", name: "E. Emmmah", id: "2125583554495336939", date: "2026-11-25", text: "clean hierarchy, every detail feels intentional" },
  { handle: "uxuimahsa", name: "Mahsa Shokrzadeh", id: "2125512140488397279", date: "2026-11-25", text: "This is a masterclass in status colors. So nice 😍🤌" },
  { handle: "designbymia", name: "Mia", id: "2127482949151101315", date: "2026-11-30", text: "the interactions are so cleannn" },
  { handle: "BuiltByMayne", name: "Jackson Mayne", id: "2126489673338114545", date: "2026-11-28", text: "this is so clean. thanks for open sourcing it" },
  { handle: "visualexplr", name: "Visual Explorer", id: "2126026436100141202", date: "2026-11-26", text: "UI pattern: Budget Modal Design with IngotUI. By @ingotui" },
  { handle: "ClimStefan", name: "Clim Stefan", id: "2125313280788803901", date: "2026-11-24", text: "such a clean design, congrats on the build" },
  { handle: "jordyarn", name: "Jordy Arnoldussen", id: "2125604314399846569", date: "2026-11-25", text: "Love the styling used here" },
  { handle: "devenmp4", name: "Deven", id: "2126559748866900316", date: "2026-11-28", text: "thanks for open-sourcing this" },
  { handle: "johnkat_Mj", name: "Johnkat Mj", id: "2127807704685064438", date: "2026-12-01", text: "You absolutely nailed it  💫💯" },
  { handle: "uisabor", name: "Saboor", id: "2127346816001941732", date: "2026-11-30", text: "Fabulous UI" },
  { handle: "UIXIfti0428", name: "UIX.Ifti", id: "2125788770801008877", date: "2026-11-26", text: "Well crafted!" },
  { handle: "dev_hazem", name: "Hazem", id: "2126762623001940225", date: "2026-11-28", text: "Looks perfect 👏🏻" },
  { handle: "sahildabasss", name: "Sahil", id: "2127273887490883899", date: "2026-11-30", text: "ok this is clean" },
  { handle: "uiuximran", name: "Imran Hossen", id: "2126523692212309980", date: "2026-11-28", text: "fantastic design" },
];

export const postUrl = (p: LovePost) => `https://x.com/${p.handle}/status/${p.id}`;
export const avatarOf = (p: { handle: string; avatar?: string }) => p.avatar || `/wall/${p.handle}.jpg`;

/**
 * Everything on the Wall of love and the places that borrow from it, editable in admin → Wall of love
 * (settings.wall). These are the defaults until the owner saves there.
 */
export type WallConfig = {
  posts: LovePost[];
  /** X handles whose faces sit under the home hero buttons, in order (up to 5) */
  heroFaces: string[];
  /** two posts beside the highlights at the top of /wall-of-love */
  beside: string[];
  /** the quote in the Pricing cover */
  pricingQuote: string;
  /** three quotes under the Pricing plans */
  pricingStrip: string[];
};

export const DEFAULT_WALL: WallConfig = {
  posts: LOVE,
  // clear real-face profile photos (owner 2026-12-02: the five with the best X profiles)
  heroFaces: ["designbymia", "mrterrycarson", "uxuimahsa", "anggastudio_", "sahildabasss"],
  beside: ["2127360300106109329", "2127267409266712836"],
  pricingQuote: "2127810554039570753",
  pricingStrip: ["2123688989857337371", "2125164364521234545", "2127267409266712836"],
};

export const findPost = (w: WallConfig, id: string) => w.posts.find((p) => p.id === id);
/** The faces for a list of handles, using each person's latest post for the picture. */
export const facesFor = (w: WallConfig, handles: string[]) =>
  handles.map((h) => w.posts.find((p) => p.handle === h)).filter((p): p is LovePost => !!p).map((p) => ({ handle: p.handle, name: p.name, src: avatarOf(p) }));
