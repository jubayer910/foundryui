/**
 * Hover sounds that sound like the thing hovered. Each icon gets the real-world sound of what it depicts (a credit
 * card swipes, a table is knocked, a heart beats, a bell rings, a page turns, a pen scribbles…), matched to the
 * icon's own hover animation where it has one (components/site/rail-cat-icon.tsx). Things without an icon fall
 * back by meaning (card → a card dealt, CTA → coins, button → a soft button press, link → a tick).
 * All foley is synthesized live with the Web Audio API on the shared AudioContext (./click-sounds.ts): no files.
 *
 * Every sound is then placed in space: stereo pan from the element's x position, a pitch nudge (±1 semitone) from
 * its y position, and a short airy room. Hover is not a user gesture, so nothing plays until the visitor's first
 * press or key on the page (unlockAudio); the rail's sound toggle mutes everything (soundAllowed, checked per play).
 *
 * Icons are recognised by `data-icon` on their <svg> (CIcon, RailCatIcon, library filters, pricing, onboarding).
 */
import { audioEngine } from "./click-sounds";

type Ctx = AudioContext;
type Pitch = number; // frequency multiplier

/** Overall hover level against the click sounds (master 0.6 + limiter live in click-sounds.ts). */
const HOVER_LEVEL = 0.6;
/** Room: how much of each sound goes to the reverb, and how far the room sits behind the dry sound. */
const ROOM_SEND = 0.26;
const ROOM_PREDELAY = 0.012;

/* ---------------------------------------------------------------- primitives */

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

/** A pitched partial. */
function tone(ctx: Ctx, out: AudioNode, t: number, o: { type?: OscillatorType; from: number; to?: number; glide?: number; peak: number; attack?: number; decay: number }) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.from, t);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide ?? o.decay));
  const a = o.attack ?? 0.002;
  env(g, t, o.peak, a, o.decay);
  osc.connect(g).connect(out);
  osc.start(t);
  osc.stop(t + a + o.decay + 0.02);
}

/** Filtered noise: paper, air, friction, clicks. `am` adds a rough amplitude flutter (scratching, rustling). */
function noiz(ctx: Ctx, out: AudioNode, t: number, nb: AudioBuffer, o: { filter: BiquadFilterType; freq: number; to?: number; q?: number; peak: number; attack?: number; decay: number; am?: number }) {
  const src = ctx.createBufferSource();
  src.buffer = nb;
  const f = ctx.createBiquadFilter();
  f.type = o.filter;
  f.frequency.setValueAtTime(o.freq, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + (o.attack ?? 0.002) + o.decay);
  f.Q.value = o.q ?? 0.8;
  const g = ctx.createGain();
  const a = o.attack ?? 0.002;
  env(g, t, o.peak, a, o.decay);
  let node: AudioNode = src.connect(f).connect(g);
  if (o.am) {
    const trem = ctx.createGain();
    trem.gain.value = 0.55;
    const lfo = ctx.createOscillator();
    lfo.type = "square";
    lfo.frequency.value = o.am;
    const depth = ctx.createGain();
    depth.gain.value = 0.45;
    lfo.connect(depth).connect(trem.gain);
    lfo.start(t);
    lfo.stop(t + a + o.decay + 0.02);
    node = node.connect(trem);
  }
  node.connect(out);
  src.start(t, Math.random() * 0.15, a + o.decay + 0.02);
}

/** A sharp mechanical click (switch, latch, ratchet tooth). */
const click = (ctx: Ctx, out: AudioNode, t: number, nb: AudioBuffer, freq: number, peak: number, decay = 0.008) =>
  noiz(ctx, out, t, nb, { filter: "bandpass", freq, q: 2.5, peak, attack: 0.0005, decay });

/** Struck metal: inharmonic partials (coins, bells, keys, rings). */
function metal(ctx: Ctx, out: AudioNode, t: number, base: number, ratios: number[], peak: number, decay: number) {
  ratios.forEach((r, i) => tone(ctx, out, t, { from: base * r, peak: peak / (1 + i * 0.6), attack: 0.001, decay: decay / (1 + i * 0.35) }));
}

/** A soft low body hit (thud, knock, heartbeat). */
const thud = (ctx: Ctx, out: AudioNode, t: number, nb: AudioBuffer, f: number, peak: number, decay = 0.07) => {
  tone(ctx, out, t, { from: f * 1.6, to: f, glide: 0.03, peak, attack: 0.003, decay });
  noiz(ctx, out, t, nb, { filter: "lowpass", freq: 500, peak: peak * 0.5, attack: 0.002, decay: decay * 0.5 });
};

/* ---------------------------------------------------------------- the foley */

type Voice = { label: string; description: string; play: (ctx: Ctx, out: AudioNode, t: number, nb: AudioBuffer, p: Pitch) => void };

export const HOVER_VOICES = {
  cardSwipe: {
    label: "Card swipe",
    description: "Credit card, payments, receipts: a card swiped through a reader, then the reader's short beep.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 1100 * p, to: 3400 * p, q: 1.3, peak: 0.09, attack: 0.02, decay: 0.08 });
      tone(ctx, out, t + 0.1, { from: 2093 * p, peak: 0.03, attack: 0.002, decay: 0.05 });
    },
  },
  tableKnock: {
    label: "Table knock",
    description: "Tables: something set down on a wooden table, a short hollow knock.",
    play: (ctx, out, t, nb, p) => {
      thud(ctx, out, t, nb, 150 * p, 0.12, 0.06);
      tone(ctx, out, t, { from: 420 * p, peak: 0.05, attack: 0.001, decay: 0.05 });
      click(ctx, out, t, nb, 1800 * p, 0.05, 0.01);
    },
  },
  cardDeal: {
    label: "Card dealt",
    description: "Cards, previews and the Cards category: a playing card flicked off the deck, a crisp papery fwip.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 2600 * p, to: 5200 * p, q: 1.1, peak: 0.08, attack: 0.008, decay: 0.045 });
      click(ctx, out, t + 0.048, nb, 4200 * p, 0.03, 0.006);
    },
  },
  blocks: {
    label: "Wood blocks",
    description: "Grid, all components, workflows: four wooden blocks pulled apart and snapped back, two small clacks.",
    play: (ctx, out, t, nb, p) => {
      for (const [dt, f] of [[0, 980], [0.05, 1180]] as const) {
        tone(ctx, out, t + dt, { type: "triangle", from: f * p, peak: 0.06, attack: 0.001, decay: 0.035 });
        click(ctx, out, t + dt, nb, 2200 * p, 0.04, 0.006);
      }
    },
  },
  chartRise: {
    label: "Bars rising",
    description: "Charts, KPIs and analytics: three small xylophone notes climbing, one per bar growing.",
    play: (ctx, out, t, _nb, p) => {
      [523.25, 659.25, 783.99].forEach((f, i) => tone(ctx, out, t + i * 0.035, { from: f * 2 * p, peak: 0.05, attack: 0.001, decay: 0.06 }));
    },
  },
  windowPop: {
    label: "Window opens",
    description: "Modals, browser and computer: a window popping open with a little overshoot.",
    play: (ctx, out, t, nb, p) => {
      tone(ctx, out, t, { from: 280 * p, to: 560 * p, glide: 0.04, peak: 0.08, attack: 0.004, decay: 0.07 });
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 1500 * p, q: 1, peak: 0.02, attack: 0.01, decay: 0.04 });
    },
  },
  drawerSlide: {
    label: "Drawer slide",
    description: "Drawers and side panels: a drawer rolling out on its runners and stopping.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "lowpass", freq: 900 * p, q: 1.5, peak: 0.07, attack: 0.02, decay: 0.08, am: 55 });
      thud(ctx, out, t + 0.1, nb, 170 * p, 0.05, 0.04);
    },
  },
  typeKey: {
    label: "Typewriter key",
    description: "Forms, text inputs and headings: one typewriter key striking the page.",
    play: (ctx, out, t, nb, p) => {
      click(ctx, out, t, nb, 3600 * p, 0.09, 0.01);
      tone(ctx, out, t + 0.004, { type: "triangle", from: 240 * p, to: 160 * p, peak: 0.07, attack: 0.002, decay: 0.04 });
    },
  },
  keyClack: {
    label: "Keyboard key",
    description: "Code, React, terminal and command: a mechanical keyboard switch, bright click on a low thock.",
    play: (ctx, out, t, nb, p) => {
      click(ctx, out, t, nb, 4200 * p, 0.08, 0.009);
      tone(ctx, out, t + 0.004, { type: "triangle", from: 210 * p, to: 140 * p, peak: 0.08, attack: 0.002, decay: 0.045 });
      click(ctx, out, t + 0.055, nb, 3200 * p, 0.025, 0.006);
    },
  },
  compass: {
    label: "Compass needle",
    description: "Navigation and compass: the needle spinning and settling, ticks slowing to a stop.",
    play: (ctx, out, t, nb, p) => {
      [0, 0.016, 0.036, 0.062, 0.098].forEach((dt, i) => click(ctx, out, t + dt, nb, (5200 - i * 450) * p, 0.05 - i * 0.006, 0.005));
    },
  },
  paperSlide: {
    label: "Paper slide",
    description: "Layouts, page templates and page headers: a sheet of paper sliding into place on another.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 3000 * p, to: 1600 * p, q: 0.7, peak: 0.07, attack: 0.02, decay: 0.07 });
    },
  },
  menuDrop: {
    label: "Menu items",
    description: "Menus: the items dropping in one after another, three light ticks stepping down.",
    play: (ctx, out, t, nb, p) => {
      [1700, 1450, 1250].forEach((f, i) => {
        tone(ctx, out, t + i * 0.03, { from: f * p, peak: 0.035, attack: 0.001, decay: 0.025 });
        click(ctx, out, t + i * 0.03, nb, 5000 * p, 0.015, 0.004);
      });
    },
  },
  bubble: {
    label: "Bubble pop",
    description: "Popovers, chat and message bubbles, chips: a water bubble popping up.",
    play: (ctx, out, t, _nb, p) => {
      tone(ctx, out, t, { from: 420 * p, to: 1150 * p, glide: 0.03, peak: 0.07, attack: 0.002, decay: 0.04 });
    },
  },
  penScribble: {
    label: "Pen scribble",
    description: "Figma, editors, pen tool and paint: a pen nib scratching a quick stroke on paper, then the cap clicks.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 3800 * p, to: 2600 * p, q: 2.2, peak: 0.06, attack: 0.01, decay: 0.08, am: 38 });
      click(ctx, out, t + 0.1, nb, 2600 * p, 0.04, 0.008);
    },
  },
  bell: {
    label: "Bell",
    description: "Notifications and feedback: a small bell swinging, one strike and its softer return.",
    play: (ctx, out, t, _nb, p) => {
      metal(ctx, out, t, 1567.98 * p, [1, 2.76, 5.4], 0.05, 0.22);
      metal(ctx, out, t + 0.09, 1567.98 * p, [1, 2.76], 0.022, 0.16);
    },
  },
  mouseClick: {
    label: "Mouse click",
    description: "Buttons and badges, cursor: a computer mouse button pressed and released.",
    play: (ctx, out, t, nb, p) => {
      click(ctx, out, t, nb, 3000 * p, 0.08, 0.008);
      click(ctx, out, t + 0.06, nb, 3600 * p, 0.045, 0.006);
    },
  },
  paperFan: {
    label: "Papers fanning",
    description: "Layers and design systems: a stack of sheets fanned open, three quick paper flicks.",
    play: (ctx, out, t, nb, p) => {
      [0, 0.03, 0.06].forEach((dt, i) => noiz(ctx, out, t + dt, nb, { filter: "bandpass", freq: (4200 - i * 500) * p, to: 2200 * p, q: 1, peak: 0.05, attack: 0.004, decay: 0.03 }));
    },
  },
  shapesPop: {
    label: "Shapes pop",
    description: "Icons and shapes: circle, triangle, cross and square popping in, four little pops.",
    play: (ctx, out, t, _nb, p) => {
      [520, 660, 600, 780].forEach((f, i) => tone(ctx, out, t + i * 0.032, { from: f * p, to: f * 1.8 * p, glide: 0.02, peak: 0.04, attack: 0.001, decay: 0.025 }));
    },
  },
  plugIn: {
    label: "Plug in",
    description: "MCP and plug: a plug pushed into its socket, friction then a solid click.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 1400 * p, to: 2400 * p, q: 1.2, peak: 0.04, attack: 0.03, decay: 0.03 });
      click(ctx, out, t + 0.06, nb, 2400 * p, 0.09, 0.01);
      thud(ctx, out, t + 0.06, nb, 220 * p, 0.05, 0.03);
    },
  },
  pageTurn: {
    label: "Page turn",
    description: "Books, docs and guides: a page lifted and turned, a soft rising paper swish.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 1400 * p, to: 5200 * p, q: 0.9, peak: 0.07, attack: 0.04, decay: 0.09 });
    },
  },
  swap: {
    label: "Swap",
    description: "Compare: two quick whooshes passing each other, one left to right and one right to left.",
    play: (ctx, out, t, nb, p) => {
      for (const [a, b] of [[-0.7, 0.7], [0.7, -0.7]] as const) {
        const pan = ctx.createStereoPanner();
        pan.pan.setValueAtTime(a, t);
        pan.pan.linearRampToValueAtTime(b, t + 0.09);
        pan.connect(out);
        noiz(ctx, pan, t, nb, { filter: "bandpass", freq: 1800 * p, to: 3600 * p, q: 1.4, peak: 0.05, attack: 0.03, decay: 0.06 });
      }
    },
  },
  bookmark: {
    label: "Bookmark drop",
    description: "Bookmark, save and saved: the ribbon dropping onto the page, a soft paper tap with a little body.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 1300 * p, q: 1, peak: 0.07, attack: 0.002, decay: 0.03 });
      thud(ctx, out, t, nb, 200 * p, 0.05, 0.04);
    },
  },
  heartbeat: {
    label: "Heartbeat",
    description: "Heart and wall of love: one heartbeat, lub-dub.",
    play: (ctx, out, t, nb, p) => {
      thud(ctx, out, t, nb, 70 * p, 0.16, 0.07);
      thud(ctx, out, t + 0.15, nb, 85 * p, 0.11, 0.06);
    },
  },
  tagSwing: {
    label: "Price tag",
    description: "Pricing and tags: a cardboard price tag flicked on its string, with a tiny jingle of its metal ring.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 2400 * p, q: 1.2, peak: 0.05, attack: 0.004, decay: 0.03 });
      metal(ctx, out, t + 0.02, 4186 * p, [1, 1.47], 0.02, 0.08);
    },
  },
  coins: {
    label: "Coins",
    description: "Buy, lifetime, upgrade, sign-up and other paid calls to action: two coins clinking.",
    play: (ctx, out, t, _nb, p) => {
      metal(ctx, out, t, 3135.96 * p, [1, 1.53, 2.21], 0.05, 0.12);
      metal(ctx, out, t + 0.045, 3520 * p, [1, 1.53, 2.21], 0.035, 0.1);
    },
  },
  sun: {
    label: "Sunlight",
    description: "Sun and light theme: a bright quick shimmer, like light glinting off glass.",
    play: (ctx, out, t, _nb, p) => {
      [2637, 3136, 3951, 5274].forEach((f, i) => tone(ctx, out, t + i * 0.014, { from: f * p, peak: 0.022, attack: 0.002, decay: 0.09 }));
    },
  },
  moon: {
    label: "Night chime",
    description: "Moon and dark theme: one soft, low wind-chime note in a quiet night.",
    play: (ctx, out, t, _nb, p) => {
      metal(ctx, out, t, 1046.5 * p, [1, 2.01], 0.04, 0.22);
    },
  },
  zip: {
    label: "Zip",
    description: "Close and cancel: a short zip swish shutting it.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 4500 * p, to: 1500 * p, q: 1.2, peak: 0.06, attack: 0.006, decay: 0.05, am: 90 });
    },
  },
  sonar: {
    label: "Search ping",
    description: "Search: a short sonar ping going out to look for things.",
    play: (ctx, out, t, _nb, p) => {
      tone(ctx, out, t, { from: 1480 * p, peak: 0.045, attack: 0.003, decay: 0.16 });
      tone(ctx, out, t, { from: 2960 * p, peak: 0.01, attack: 0.002, decay: 0.05 });
    },
  },
  clock: {
    label: "Clock",
    description: "Clock and history: one tick-tock of a clock.",
    play: (ctx, out, t, nb, p) => {
      click(ctx, out, t, nb, 4800 * p, 0.06, 0.007);
      click(ctx, out, t + 0.12, nb, 2600 * p, 0.05, 0.008);
    },
  },
  rocket: {
    label: "Rocket",
    description: "Rocket and launch: a short whoosh lifting off.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "lowpass", freq: 400 * p, to: 3600 * p, q: 1.4, peak: 0.07, attack: 0.05, decay: 0.08 });
    },
  },
  zap: {
    label: "Zap",
    description: "Bolt and power: a tiny electric crackle.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "highpass", freq: 2500 * p, q: 0.7, peak: 0.05, attack: 0.002, decay: 0.05, am: 70 });
      tone(ctx, out, t, { type: "sawtooth", from: 120 * p, peak: 0.012, attack: 0.002, decay: 0.05 });
    },
  },
  twinkle: {
    label: "Twinkle",
    description: "Sparkles and AI: three quick rising twinkles.",
    play: (ctx, out, t, _nb, p) => {
      [2093, 2637, 3136].forEach((f, i) => tone(ctx, out, t + i * 0.028, { from: f * p, peak: 0.03, attack: 0.001, decay: 0.05 }));
    },
  },
  envelope: {
    label: "Envelope",
    description: "Mail: a letter slid out of its envelope, a dry paper swish.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 2200 * p, to: 3800 * p, q: 0.8, peak: 0.06, attack: 0.02, decay: 0.06 });
    },
  },
  keys: {
    label: "Keys",
    description: "Key and API keys: a small bunch of keys jingling.",
    play: (ctx, out, t, _nb, p) => {
      [0, 0.03, 0.055, 0.09].forEach((dt, i) => metal(ctx, out, t + dt, (4400 + i * 520) * p, [1, 1.41], 0.018, 0.05));
    },
  },
  lock: {
    label: "Lock",
    description: "Lock, shield and security: a latch clicking shut, two metal clicks.",
    play: (ctx, out, t, nb, p) => {
      click(ctx, out, t, nb, 3000 * p, 0.07, 0.008);
      click(ctx, out, t + 0.03, nb, 2200 * p, 0.06, 0.01);
    },
  },
  ratchet: {
    label: "Ratchet",
    description: "Refresh and sync: a ratchet turning, a quick run of teeth.",
    play: (ctx, out, t, nb, p) => {
      for (let i = 0; i < 6; i++) click(ctx, out, t + i * 0.016, nb, 3400 * p, 0.04, 0.004);
    },
  },
  check: {
    label: "Check mark",
    description: "Check and done: a pen drawing a quick tick.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 2600 * p, to: 4200 * p, q: 2, peak: 0.05, attack: 0.006, decay: 0.035 });
    },
  },
  slider: {
    label: "Slider",
    description: "Filters, sliders and sort: a slider knob passing three soft detents.",
    play: (ctx, out, t, nb, p) => {
      [0, 0.028, 0.056].forEach((dt) => click(ctx, out, t + dt, nb, 2000 * p, 0.04, 0.006));
    },
  },
  chain: {
    label: "Chain link",
    description: "Links: two chain links clinking.",
    play: (ctx, out, t, _nb, p) => {
      metal(ctx, out, t, 2500 * p, [1, 1.64], 0.03, 0.06);
      metal(ctx, out, t + 0.04, 2750 * p, [1, 1.64], 0.022, 0.05);
    },
  },
  bag: {
    label: "Shopping bag",
    description: "Shopping and briefcase: a paper bag rustling.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 3000 * p, q: 0.6, peak: 0.06, attack: 0.01, decay: 0.09, am: 30 });
    },
  },
  calendar: {
    label: "Calendar page",
    description: "Calendar: a day torn off a desk calendar.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "highpass", freq: 2500 * p, q: 0.8, peak: 0.05, attack: 0.01, decay: 0.07, am: 120 });
    },
  },
  press: {
    label: "Button press",
    description: "Plain buttons with no icon: a soft plastic button pressed and released.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "lowpass", freq: 1400 * p, peak: 0.05, attack: 0.002, decay: 0.02 });
      tone(ctx, out, t, { type: "triangle", from: 190 * p, peak: 0.05, attack: 0.002, decay: 0.035 });
      click(ctx, out, t + 0.05, nb, 2400 * p, 0.025, 0.005);
    },
  },
  tick: {
    label: "Tick",
    description: "Plain text links, info and anything else: one light tick.",
    play: (ctx, out, t, nb, p) => {
      click(ctx, out, t, nb, 4200 * p, 0.045, 0.005);
    },
  },
  speaker: {
    label: "Speaker",
    description: "Sound on/off (speaker icon): a speaker's soft test blip, two gentle notes.",
    play: (ctx, out, t, _nb, p) => {
      tone(ctx, out, t, { from: 880 * p, peak: 0.04, attack: 0.004, decay: 0.05 });
      tone(ctx, out, t + 0.05, { from: 1318.5 * p, peak: 0.035, attack: 0.004, decay: 0.07 });
    },
  },
  copier: {
    label: "Copier",
    description: "Copy buttons (two squares): a photocopier's light bar sweeping across the page.",
    play: (ctx, out, t, nb, p) => {
      noiz(ctx, out, t, nb, { filter: "bandpass", freq: 900 * p, to: 2400 * p, q: 3, peak: 0.05, attack: 0.02, decay: 0.08 });
      tone(ctx, out, t, { from: 220 * p, to: 330 * p, peak: 0.02, attack: 0.02, decay: 0.08 });
    },
  },
} satisfies Record<string, Voice>;

export type HoverKind = keyof typeof HOVER_VOICES;

/* ---------------------------------------------------------------- what is hovered */

/** Clickable things (same list as the cursor rules in globals.css) plus elements that ask for a sound. */
export const HOVERABLE =
  "a[href], button, [role=button], [role=link], [role=tab], [role=menuitem], [role=menuitemradio], [role=menuitemcheckbox], [role=option], [role=switch], [role=checkbox], [role=radio], summary, label[for], input[type=checkbox], input[type=radio], input[type=submit], input[type=button], .cursor-pointer, [data-hover-sound]";

/** Icon name (data-icon) or label words → the real sound of that thing. First match wins. */
const SOUND_OF: [RegExp, HoverKind][] = [
  [/volume|speaker|\bsound\b|\bmute/, "speaker"],
  [/figma|pen-tool|editor|paint|palette|brush/, "penScribble"],
  [/\bcopy\b|copied|duplicate/, "copier"],
  [/credit-card|auth-and-payments|payment|receipt|money|wallet|billing/, "cardSwipe"],
  [/bookmark|\bsaved?\b/, "bookmark"],
  [/heart|love/, "heartbeat"],
  [/\btag\b|nav-tag|pricing|price/, "tagSwing"],
  [/table/, "tableKnock"],
  [/cards?-0|^cards$|cat-cards/, "cardDeal"],
  [/chart|kpi|analytics|stats/, "chartRise"],
  [/modal|browser|computer|window/, "windowPop"],
  [/drawer|sidebar/, "drawerSlide"],
  [/form|input|heading|page-headers|text/, "typeKey"],
  [/compass|navigation/, "compass"],
  [/layout|template|page-templates|dashboard/, "paperSlide"],
  [/menu/, "menuDrop"],
  [/popover|bubble|chat|message|comment/, "bubble"],
  [/notification|bell|feedback/, "bell"],
  [/cursor|buttons-badges/, "mouseClick"],
  [/layers|design system/, "paperFan"],
  [/shapes|icons/, "shapesPop"],
  [/plug|mcp|connect/, "plugIn"],
  [/book|docs|guide|blog/, "pageTurn"],
  [/compare/, "swap"],
  [/grid|cat-all|workflow|all components/, "blocks"],
  [/\bsun\b|sun-|light/, "sun"],
  [/moon|dark/, "moon"],
  [/^x$|cancel|close|dismiss/, "zip"],
  [/search/, "sonar"],
  [/clock|history|recent|calendar-0?/, "clock"],
  [/rocket|launch/, "rocket"],
  [/bolt|zap|power/, "zap"],
  [/sparkle|ai-brain|\bai\b|magic|infinity/, "twinkle"],
  [/mail|envelope|newsletter/, "envelope"],
  [/key-|api key|\bkey\b/, "keys"],
  [/lock|shield|security/, "lock"],
  [/refresh|sync|reload/, "ratchet"],
  [/tick|check/, "check"],
  [/filter|slider|sort/, "slider"],
  [/link/, "chain"],
  [/shopping|bag|briefcase/, "bag"],
  [/calendar/, "calendar"],
  [/code|react|terminal|command|cli/, "keyClack"],
];

const CTA_TEXT = /\b(get pro|go pro|upgrade|lifetime|buy|subscribe|checkout|get started|start free|start for free|try it free|unlock|claim|get the deal|get access|sign up)\b/;

const match = (s: string): HoverKind | null => {
  for (const [re, k] of SOUND_OF) if (re.test(s)) return k;
  return null;
};

/** Picks the sound for a hovered element. `data-hover-sound="<kind>"` (or "none") on it or a parent overrides. */
export function classify(el: Element): HoverKind | null {
  const forced = el.closest("[data-hover-sound]")?.getAttribute("data-hover-sound");
  if (forced) return forced in HOVER_VOICES ? (forced as HoverKind) : null;

  const card = isCard(el);
  const label = `${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("title") ?? ""} ${card ? "" : (el.textContent ?? "").slice(0, 60)}`.toLowerCase().trim();
  const isAction = el.tagName === "BUTTON" || el.tagName === "A" || el.getAttribute("role") === "button";
  // paid calls to action ring the till, whatever decorative icon they carry
  if (isAction && CTA_TEXT.test(label)) return "coins";
  if (card) return "cardDeal";
  // the icon the element shows (cards hold whole previews full of icons, so they never go by icon)
  const icon = el.querySelector("[data-icon]")?.getAttribute("data-icon");
  const byIcon = icon ? match(icon) : null;
  if (byIcon) return byIcon;
  const byLabel = el.matches("button, [role=button]") ? match(label) : null;
  if (byLabel) return byLabel;
  if (el.getAttribute("role") === "tab" || el.getAttribute("role") === "option" || /rounded-full|chip|pill/.test(el.className.toString())) return "bubble";
  if (el.matches("button, [role=button], summary, input")) return "press";
  return "tick";
}

/** Large clickable surfaces (library cards, previews, template tiles). */
export function isCard(el: Element) {
  if (el.hasAttribute("data-card")) return true;
  const r = el.getBoundingClientRect();
  return r.width >= 150 && r.height >= 110;
}

/* ---------------------------------------------------------------- space: pan, pitch, room */

const rooms = new WeakMap<AudioContext, AudioNode>();

/** A short, airy stereo room, built once per AudioContext: decorrelated noise with a smooth exponential tail. */
function room(ctx: AudioContext, out: AudioNode) {
  let input = rooms.get(ctx);
  if (input) return input;
  const len = Math.floor(ctx.sampleRate * 0.75);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const k = i / len;
      // one-pole low-pass that closes over time: bright early reflections, dark soft tail ("air", not hiss)
      const a = 0.55 - 0.45 * k;
      lp += a * ((Math.random() * 2 - 1) - lp);
      d[i] = lp * Math.pow(1 - k, 2.6);
    }
  }
  const pre = ctx.createDelay(0.1);
  pre.delayTime.value = ROOM_PREDELAY;
  const conv = ctx.createConvolver();
  conv.buffer = ir;
  const tone = ctx.createBiquadFilter();
  tone.type = "highpass";
  tone.frequency.value = 280; // keep the room out of the low end
  const wet = ctx.createGain();
  wet.gain.value = 0.9;
  pre.connect(conv).connect(tone).connect(wet).connect(out);
  input = pre;
  rooms.set(ctx, input);
  return input;
}


/* ---------------------------------------------------------------- playing */

let lastAt = 0;
let energy = 0;
let energyAt = 0;

/**
 * Plays the voice for `kind` placed at the element's position. Silent until the AudioContext exists (first press).
 * Fast sweeps are thinned: at least 45 ms between sounds, and a decaying "busyness" meter turns each next sound
 * down and drops it entirely when the pointer is racing across many targets.
 */
export function playHover(kind: HoverKind, rect: DOMRect) {
  const e = audioEngine(false);
  if (!e || e.ctx.state !== "running") return;
  const now = performance.now();
  if (now - lastAt < 45) return;
  energy = energy * Math.exp(-(now - energyAt) / 450);
  energyAt = now;
  if (energy > 4.5) return;
  lastAt = now;
  const duck = 1 / (1 + 0.32 * energy);
  energy += 1;

  const vw = window.innerWidth || 1;
  const vh = window.innerHeight || 1;
  const cx = Math.min(Math.max((rect.left + rect.width / 2) / vw, 0), 1);
  const cy = Math.min(Math.max((rect.top + rect.height / 2) / vh, 0), 1);

  const pitch = Math.pow(2, ((0.5 - cy) * 2) / 12) * (1 + (Math.random() - 0.5) * 0.008); // ±1 semitone + tiny humanize

  const { ctx, out, noise } = e;
  const t = ctx.currentTime + 0.003;
  const level = ctx.createGain();
  level.gain.value = HOVER_LEVEL * duck;
  const pan = ctx.createStereoPanner();
  pan.pan.value = (cx * 2 - 1) * 0.8;
  const send = ctx.createGain();
  send.gain.value = ROOM_SEND;
  level.connect(pan);
  pan.connect(out);
  pan.connect(send).connect(room(ctx, out));
  (HOVER_VOICES[kind] as Voice).play(ctx, level, t, noise, pitch);
  // free the per-sound nodes once the tail has rung out
  setTimeout(() => {
    level.disconnect();
    pan.disconnect();
    send.disconnect();
  }, 1200);
}

/** Preview helper for /dev/cursor-sounds: builds the context (call from a click) and plays a voice centred. */
export function previewHover(kind: HoverKind, x = 0.5, y = 0.5) {
  const e = audioEngine(true);
  if (!e) return;
  const go = () => playHover(kind, new DOMRect(x * window.innerWidth, y * window.innerHeight, 0, 0));
  if (e.ctx.state === "running") go();
  else void e.ctx.resume().then(go);
}

/** Builds/resumes the shared AudioContext on the first real press or key, so hover sounds can start after it. */
export function unlockAudio() {
  // building the context costs 100–200 ms of main thread: do it after the press paints (activation still valid)
  requestAnimationFrame(() => setTimeout(() => audioEngine(true), 0));
}
