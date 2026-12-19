# Ingot UI MCP: আরও ভালো ডিজাইন রেজাল্টের প্ল্যান

তারিখ: ১৯ ডিসেম্বর ২০২৬
অবস্থা: **প্ল্যান, এখনো কিছু বদলানো হয়নি।** তুমি অনুমোদন দিলে ধাপে ধাপে কাজ শুরু হবে, আর প্রতিটা ধাপ এই চ্যাটেই টেস্ট করে দেখানো হবে।

লক্ষ্য: কেউ Claude Code, Codex বা Cursor-এ আমাদের MCP যোগ করে খুব সাধারণ একটা প্রম্পট দিলেও ("একটা SaaS dashboard বানাও") যেন **আমাদের template-এর মানের** একটা গোছানো, কাজ-করা, সুন্দর ডিজাইন পায়। এর জন্য তাকে বিস্তারিত প্রম্পট লিখতে হবে না, কারণ ডিজাইনের নিয়ম MCP-র ভেতরেই থাকবে।

এই প্ল্যান চারটা দৃষ্টিকোণ থেকে লেখা: অভিজ্ঞ প্রোডাক্ট ডিজাইনার, প্রম্পট আর AI ইঞ্জিনিয়ার, রিসার্চার, আর টেকনিক্যাল ইঞ্জিনিয়ার।

---

## ১. আজকের অবস্থা: আসল টেস্টের ফল

আমি নিজে এজেন্ট হয়ে live MCP-তে (mcp.ingotui.com) কয়েকটা সাধারণ প্রম্পট দিয়েছি, যেমনটা একজন সাধারণ user দেবে।

### টেস্ট ১: "Build me a SaaS analytics dashboard"

**MCP যা দিয়েছে:**

![MCP-র তৈরি SaaS dashboard](img/01-baseline-saas-dashboard.jpg)

**আমাদের নিজের Loopo template, মানে যে মান আমরা চাই:**

![Loopo template](img/02-loopo-template-reference.jpg)

তফাতগুলো এক নজরে:

| বিষয় | MCP-র রেজাল্ট | আমাদের template |
|---|---|---|
| Chart | **একটাও নেই** (analytics dashboard অথচ chart নেই) | ১২ মাসের তুলনা, cash flow, trend |
| KPI | "Total reports", "Total team", মানে শুধু কয়টা আছে তার গণনা | Revenue, net cash flow, retention, active customers |
| KPI card | শুধু সংখ্যা আর তালিকা | সংখ্যা, trend bar, তুলনা |
| Shell | আছে, ঠিকঠাক | আছে |
| কাজ-করা control | আছে | নেই (template ছবির মতো) |

**মূল কথা:** shell আর কাজ-করা control ঠিক আছে, কিন্তু **ডিজাইনের "মাংস" নেই**। Chart নেই, metric অর্থহীন, ভিজ্যুয়াল hierarchy দুর্বল। আমাদের ৪,৬৫১টা component, তার মধ্যে ৫০৩টা chart, প্রায় ব্যবহারই হচ্ছে না।

### টেস্ট ২: output-এর আকার

`scaffold_screen` একবারে **৮৮,৪৮০ অক্ষর** ফেরত দিয়েছে। Claude Code একটা MCP উত্তরে ডিফল্টে ২৫,০০০ token-এর বেশি নেয় না। তাই উত্তরটা সরাসরি এজেন্টের কাছে পৌঁছায়নি, ফাইলে চলে গেছে, আর এজেন্টকে টুকরো টুকরো করে পড়তে হয়েছে। একটা template-এর `get_component_code` আরও বড়, ১ লাখ থেকে ২ লাখ ৮০ হাজার অক্ষর। Cursor-এর মতো client এগুলো কেটে ফেলে, ফলে এজেন্ট অর্ধেক code লেখে।

### টেস্ট ৩: `get_chart` ("গত ১২ মাসের MRR")

- **ভাঙা code:** ফেরত আসা code-এ `import "@/lib/utils"` আর `"@/components/ui/chart-kit"` আছে, কিন্তু ফাইলগুলো লিখতে বলা হচ্ছে `components/ingot/utils.ts` আর `components/ingot/chart-kit.tsx`-এ। পথ মেলে না, তাই **code compile হবে না**।
- `props: null`: chart-এ data কীভাবে দিতে হবে, সেটা এজেন্টকে বলা হচ্ছে না।
- সব সময় Loopo-র chart দেয়, অন্য system-এর chart দেয় না।

### টেস্ট ৪: `search_components`

- "empty state" খুঁজলে ঠিক জিনিসের সাথে অপ্রাসঙ্গিক জিনিসও আসে ("Dataset billing-disputes-q4", "Node, Root, Luis & Jackie")।
- "date range picker" ভালো কাজ করে।
- ছবি দেখায় না। এজেন্ট শুধু নাম দেখে বাছে, কেমন দেখতে তা জানে না।

---

## ২. সমস্যাগুলো, চার দৃষ্টিকোণ থেকে

### ক) প্রোডাক্ট ডিজাইনারের চোখে

১. **Dashboard-এর ধরন বোঝে না।** "Analytics" মানে trend, তুলনা আর ভাগ। "Operations" মানে queue, status আর SLA। "CRM" মানে pipeline আর funnel। এখন সব dashboard-ই একই ছাঁচে বানানো: ৪টা KPI, দুটো তালিকা, একটা table।
২. **Metric অর্থহীন।** "Total team: 18" কোনো সিদ্ধান্তে সাহায্য করে না। ভালো dashboard দেখায় পরিবর্তন, লক্ষ্য আর সমস্যা।
৩. **Chart ব্যবহার হয় না।** ৫০৩টা chart থাকা সত্ত্বেও generator একটাও বসায় না।
৪. **শুধু overview page ভালো।** List, detail, settings, form, auth আর onboarding page-এর জন্য আলাদা ছাঁচ নেই, সব page একই table।
৫. **State নেই।** Loading (skeleton), empty, error আর permission-না-থাকা অবস্থা নেই। আসল প্রোডাক্টে এগুলো সবচেয়ে বেশি চোখে পড়ে।
৬. **Responsive দুর্বল।** Library component-গুলো Figma-র নির্দিষ্ট pixel মাপের, ছোট পর্দায় ভাঙে।
৭. **Dark mode:** কয়েকটা system-এ dark আছে, কিন্তু generator সেটা চালু করে না।

### খ) প্রম্পট আর AI ইঞ্জিনিয়ারের চোখে

১. **Tool বেশি, সীমারেখা অস্পষ্ট।** ১৫টা tool, যার কয়েকটা একই কাজ করে (`get_component`, `get_component_code`, `add_components`)। এজেন্ট প্রায়ই ভুলটা বেছে নেয়।
২. **Tool-এর বিবরণ পুরোনো।** যেমন `search_components` বলে "across all six systems", অথচ system ১২টা।
৩. **নিয়মে স্ববিরোধ।** Rules বলে "শুধু `--fu-*` token, কোনো hex নয়", কিন্তু Loopo ছাড়া কোনো system-এর token নেই, আর library component-এর ভেতরে hex আছে। ফলে `audit_ui` আমাদের নিজের component-কেই ভুল ধরে, আর এজেন্ট সেগুলো "ঠিক" করতে গিয়ে নষ্ট করে।
৪. **উত্তর অনেক বড়।** এজেন্টের context ভরে যায়, ফলে পরের নির্দেশ ভুলে যায়।
৫. **MCP-র শক্তিশালী feature ব্যবহার হচ্ছে না:**
   - **Prompts:** Claude Code-এ `/ingot-ui:dashboard`-এর মতো slash command হয়ে দেখা দেয়।
   - **Resources:** ডিজাইন গাইড, যা এজেন্ট দরকার মতো পড়ে।
   - **Image content:** tool থেকে component-এর ছবি দেখানো যায়, তখন এজেন্ট "দেখে" বাছতে পারে।
   - **Tool annotations:** read-only কিনা বলে দেওয়া যায়, তাতে client বারবার permission চায় না।
৬. **যাচাইয়ের ধাপ নেই।** এজেন্ট বানায়, কিন্তু ডিজাইন নিয়ম মেনেছে কিনা দেখার কোনো checklist পায় না।

### গ) রিসার্চারের চোখে (অন্যরা কী করে, কী কাজ করে)

- **shadcn MCP:** ফাইলের পুরো code পাঠায় না। পাঠায় `npx shadcn add …` command, ফলে context ছোট থাকে আর ফাইল ঠিক জায়গায় পড়ে। আমাদের `npx ingotui add` আছে, কিন্তু MCP ব্যবহার করে না।
- **21st.dev Magic MCP / v0:** আগে কয়েকটা অপশন দেখায়, তারপর বানায়। Inspiration আর build আলাদা ধাপ।
- **Anthropic-এর "agent-এর জন্য tool লেখা" গাইড:**
  - অল্প, পরিষ্কার tool রাখতে হবে।
  - উত্তর ছোট আর কাজের হতে হবে; বড় হলে টুকরো বা সারাংশ।
  - ভুল হলে ভুল-বার্তায় পরের ধাপ বলে দিতে হবে।
  - আর সবচেয়ে জরুরি: **eval দিয়ে মাপতে হবে, অনুমানে নয়।**
- **Claude Code-এর সীমা:** MCP উত্তর ১০,০০০ token-এর বেশি হলে সতর্কবার্তা দেয়, ২৫,০০০-এর বেশি হলে কেটে ফেলে।

### ঘ) টেকনিক্যাল দৃষ্টিকোণ

- Library component-গুলো inline-style, নির্দিষ্ট মাপের আর props ছাড়া। এগুলো আসলে "ছবির মতো code", এজেন্ট এতে data দিতে পারে না।
- Shadcn-style Tailwind version আছে অনেকগুলোর, ১৮ ডিসেম্বর থেকে MCP-তে live। এগুলোকে ডিফল্ট করা উচিত যেখানে সম্ভব।
- Import path-এর অমিল (টেস্ট ৩) প্রমাণ করে যে MCP-র output-এর জন্য কোনো স্বয়ংক্রিয় compile-test নেই।
- MCP deploy-এর আগে কোনো regression test চলে না।

---

## ৩. একটা ভালো dashboard-এ কী কী থাকা চাই (নিয়মের তালিকা)

এই তালিকা MCP-র ভেতরে "ডিজাইন নিয়ম" হিসেবে থাকবে। Generator নিজে এগুলো মানবে, আর `audit_ui` এগুলো দিয়ে যাচাই করবে।

**কাঠামো (shell):**
- Sidebar (brand, গ্রুপ, active অবস্থা, count, ছোট-বড় করা), topbar (breadcrumb, ⌘K, notification, account), page header (শিরোনাম, উপশিরোনাম, filter, একটা primary action)।
- System-এর নিজের layout (rail/frame/panel/flat), card আর রং।

**Overview page, dashboard-এর ধরন অনুযায়ী:**
- **Analytics:** trend line বা bar chart, তুলনা (আগের সময়ের সাথে), ভাগ (donut বা stacked), top তালিকা।
- **Operations:** live status, queue, SLA, সতর্কবার্তা।
- **Finance:** cash flow, আয়-ব্যয়, invoice-এর অবস্থা।
- **CRM / Sales:** pipeline, funnel, deal-এর অবস্থা।
- **AI / Agent:** run, সফলতার হার, খরচ, agent network।
- KPI card: মান, পরিবর্তন (↑/↓ আর রং), তুলনার সময়কাল, ছোট trend।

**অন্য page:**
- **List:** filter tab, search, sort, pagination, row menu, bulk select।
- **Detail:** header, তথ্যের প্যানেল, activity timeline, related item।
- **Settings:** section-ভাগ, save/cancel, বিপজ্জনক কাজ আলাদা।
- **Form, modal, drawer:** validation, ভুল-বার্তা, ধাপে ধাপে।

**State (সবচেয়ে বেশি বাদ পড়ে):**
- Loading skeleton, empty state (কাজের CTA সহ), error (আবার চেষ্টার বোতাম), কোনো ফল না পাওয়া, অনুমতি নেই।

**মান:**
- Responsive (১৪৪০ থেকে ৩৯০ পর্যন্ত), keyboard দিয়ে চালানো, focus দেখা যায়, contrast ঠিক, `aria` লেবেল।
- আমাদের নিয়ম: কোনো decorative dot নয়, icon শুধু অর্থপূর্ণ আর 1.5px stroke, standard font।
- Dark mode যেখানে system সমর্থন করে।

---

## ৪. প্ল্যান: ধাপগুলো

প্রতিটা ধাপের শেষে এই চ্যাটে টেস্ট করব, স্ক্রিনশট নেব, আর eval স্কোর মিলিয়ে দেখব। স্কোর না বাড়লে পরের ধাপে যাব না।

### ধাপ ০: মাপকাঠি বানানো (eval), সবার আগে

- **১০টা আদর্শ প্রম্পট**, সাধারণ user যেমন লিখবে:
  1. "Build me a SaaS analytics dashboard"
  2. "CRM dashboard"
  3. "AI agent platform, small table at the bottom"
  4. "Finance dashboard in dark mode"
  5. "E-commerce orders admin"
  6. "Settings page for my app"
  7. "A customers list page with filters"
  8. "A KPI card that shows MRR with a trend"
  9. "Login and sign-up pages"
  10. "Project management app like Linear"
- **স্কোরিং (১০০ নম্বর):** shell (১০), ধরন-ঠিক layout (১৫), অর্থপূর্ণ metric (১০), chart আর ভিজ্যুয়াল (১৫), state (১০), কাজ-করা control (১০), responsive (১০), compile হয় (১০), ডিজাইন নিয়ম মানে (৫), context-এ আঁটে (৫)।
- একটা script থাকবে, যা প্রতিটা প্রম্পট চালাবে, ফল preview-তে বসাবে, compile করবে আর স্ক্রিনশট নেবে। তারপর আমি চোখে দেখে স্কোর দেব।
- **আজকের আনুমানিক স্কোর:** ৪৫–৫৫/১০০। প্রথম কাজ এটা আসলে মেপে নেওয়া।
- **লক্ষ্য:** ৮৫+/১০০।

### ধাপ ১: জরুরি মেরামত (ছোট, দ্রুত, বড় লাভ)

- `get_chart` আর core component-এর import path ঠিক করা।
- Output ছোট করা: বড় ফাইল inline না পাঠিয়ে `npx ingotui add <slug>` command দেওয়া, সাথে ছোট সারাংশ। সব উত্তর ১০,০০০ token-এর নিচে রাখা।
- পুরোনো বিবরণ ঠিক করা (system ৬টা নয়, ১২টা)।
- `audit_ui`: আমাদের নিজের library component-এর ভেতরে hex থাকলে ভুল ধরবে না। শুধু এজেন্টের নিজের লেখা code-এ ধরবে।
- `get_chart`: data কীভাবে দিতে হয় (props) সেটা সঠিকভাবে বলা।

### ধাপ ২: AI-কে বোঝানো (প্রম্পট ইঞ্জিনিয়ারিং)

- **Server instructions নতুন করে লেখা:** ছোট, ক্রমানুসারে, প্রথমে "কোন কাজে কোন tool"। অপ্রয়োজনীয় নিষেধ বাদ।
- **Tool কমানো বা গোছানো:**
  - `plan_ui`: কী বানাবে, কোন system, কোন page আর section; ছোট উত্তর।
  - `build_ui`: পুরো screen বা app।
  - `find_components`: ছবিসহ।
  - `add_components`: CLI command।
  - `check_ui`: নিয়ম যাচাই।
  - বাকিগুলো পেছনে থাকবে, পুরোনো client-এর জন্য।
- **MCP Prompts (slash command):** `/ingot-ui:dashboard`, `/ingot-ui:page`, `/ingot-ui:review`। User শুধু বিষয়টা লিখলেই পুরো নিয়ম চলে আসবে।
- **MCP Resources:** "ডিজাইন নিয়মের তালিকা" (অংশ ৩) আর প্রতিটা system-এর ছোট গাইড। এজেন্ট দরকার হলেই পড়বে, প্রতিবার context ভরবে না।
- **Init-এর rules file** (CLAUDE.md, AGENTS.md, .cursor): system অনুযায়ী আলাদা, সঠিক নিয়ম। যেমন Abotix-এর জন্য Loopo-র token-এর কথা থাকবে না।

### ধাপ ৩: ডিজাইনের মান (প্রোডাক্ট ডিজাইন)

- **Dashboard-এর ধরন চেনা:** analytics, operations, finance, CRM, AI, e-commerce, project। প্রতিটার জন্য আলাদা "রেসিপি": কোন KPI, কোন chart, কোন section।
- **Chart বসানো:** প্রতিটা overview-তে কমপক্ষে ১টা বড় trend chart আর ১টা ভাগ বা তুলনার chart, ঠিক system থেকে, data props সহ।
- **অর্থপূর্ণ KPI:** প্রতিটা ধরনের জন্য বাস্তব metric (MRR, churn, conversion; SLA, backlog; ইত্যাদি), সাথে ছোট trend।
- **Page-এর ধরন:** list, detail, settings, form, auth, onboarding। প্রতিটার নিজস্ব ছাঁচ।
- **State:** loading, empty, error সব page-এ, ডিফল্টে।
- **Responsive:** fixed-size library component-এর জায়গায় যেখানে সম্ভব Tailwind version। বাকিগুলো মাপ মিলিয়ে বসানো।
- **Dark mode:** system সমর্থন করলে toggle কাজ করবে।

### ধাপ ৪: এজেন্টকে "দেখার চোখ" দেওয়া

- `find_components` ছোট preview ছবি ফেরত দেবে। এজেন্ট দেখে বাছবে, ভুল component কম আসবে।
- Search আরও ভালো: সমার্থক শব্দ ("revenue" = "MRR" = "income"), অপ্রাসঙ্গিক ফল বাদ, প্রতিটা system থেকে সেরাটা।

### ধাপ ৫: যাচাই আর মান-রক্ষা

- `check_ui`: অংশ ৩-এর তালিকা ধরে যাচাই। Shell আছে কিনা, state আছে কিনা, chart আছে কিনা, decorative dot নেই কিনা, aria লেবেল আছে কিনা।
- MCP deploy-এর আগে eval script চালাতেই হবে: সব প্রম্পট compile হতে হবে, আর স্কোর আগের চেয়ে কম হওয়া চলবে না।
- ব্যবহারের হিসাব: কোন tool কতবার, কোথায় ব্যর্থ। এ থেকে পরের উন্নতি ঠিক হবে।

---

## ৫. ক্রম আর সময়ের ধারণা

| ধাপ | কী | আনুমানিক সময় | আশা করা স্কোর |
|---|---|---|---|
| ০ | Eval আর মাপকাঠি | ১ সেশন | আজকের স্কোর জানা |
| ১ | জরুরি মেরামত | ১ সেশন | +১০ |
| ২ | প্রম্পট, tool গোছানো, slash command | ১–২ সেশন | +১০ |
| ৩ | ডিজাইন রেসিপি, chart, state, page-এর ধরন | ২–৩ সেশন | +২০ |
| ৪ | ছবিসহ search | ১ সেশন | +৫ |
| ৫ | যাচাই আর deploy-এর আগে test | ১ সেশন | মান ধরে রাখা |

প্রতিটা ধাপ আগে localhost-এ, এই চ্যাটে টেস্ট হবে। তুমি "ঠিক আছে" বললে তবেই live-এ deploy হবে।

---

## ৬. তোমার সিদ্ধান্ত লাগবে যেখানে

১. **Tool গোছানো:** পুরোনো tool নাম (যেমন `scaffold_screen`) রেখে দেব, নাকি নতুন নামে (`build_ui`) আনব? আমার পরামর্শ: নতুন নাম আনব, আর পুরোনোগুলো এখনকার client-এর জন্য চালু রাখব।
২. **ডিফল্ট style:** যেখানে Tailwind version আছে, সেখানে সেটাই ডিফল্ট দেব (responsive, data দেওয়া যায়)? আমার পরামর্শ: হ্যাঁ।
৩. **Free plan:** ছবিসহ search আর slash command সবার জন্য খোলা থাকবে?

---

## ৭. পরের ধাপ

তুমি অনুমোদন দিলে আমি **ধাপ ০ (eval) আর ধাপ ১ (জরুরি মেরামত)** দিয়ে শুরু করব। তারপর এই ফাইলেই আগে-পরে স্ক্রিনশট আর স্কোর যোগ করব।

---

# ফলাফল: ১৯ ডিসেম্বর ২০২৬ (ধাপ ০, ১ আর ৩ শেষ; শুধু localhost-এ)

> এখনো কিছু commit বা deploy হয়নি। সব পরিবর্তন localhost-এর MCP-তে চালিয়ে দেখা হয়েছে।

## স্কোর: আগে আর পরে

একই ১০টা প্রম্পট, একই ১০০ নম্বরের মাপকাঠি। স্কোর নিজে থেকে গোনে `apps/mcp/eval/score.mjs`।

| প্রম্পট | আগে | ধাপ ১-এর পর | ধাপ ৩-এর পর |
|---|---|---|---|
| SaaS analytics dashboard | 61 | 64 | **97** |
| CRM dashboard | 61 | 64 | **97** |
| AI agent platform, small table | 64 | 67 | **97** |
| Finance dashboard in dark mode | 56 | 59 | **97** |
| E-commerce orders admin | 61 | 64 | **97** |
| Settings page | 44 | 47 | **97** |
| Customers list page | 44 | 47 | **97** |
| KPI card with MRR trend | 87 (compile হতো না) | 97 | **97** |
| Login and sign-up pages | 44 | 47 | **90** |
| Project management app | 64 | 67 | **97** |
| **গড়** | **58.6** | **62.3** | **96.3** |

**সৎ মূল্যায়ন:** স্বয়ংক্রিয় স্কোর মাপে কাঠামো ঠিক আছে কিনা: chart আছে কিনা, state আছে কিনা, compile হয় কিনা। এটা একটু উদার। আমি নিজে প্রতিটা স্ক্রিনশট চোখে দেখে ডিজাইনের মান **১০-এ ৮ থেকে সাড়ে ৮** দেব। কী কী এখনো বাকি, নিচে "যা এখনো বাকি" অংশে লেখা আছে।

## আগে আর পরে: ছবিতে

**১. "Build me a SaaS analytics dashboard"**

আগে: chart নেই, KPI-তে শুধু গণনা।

![আগে](img/01-baseline-saas-dashboard.jpg)

পরে: সত্যিকারের metric (MRR, active users, churn, conversion), প্রতিটায় ছোট trend। সাথে revenue chart (এ বছর বনাম গত বছর), plan অনুযায়ী donut, top channels আর invoice table।

![পরে](img/10-after-saas.jpg)

**২. "Finance dashboard in dark mode"**

আগে: ভুল system (Hue, যেটা AI eval-এর জন্য), আর dark-ও না।

![আগে](img/03-baseline-finance-dark.jpg)

পরে: Montra (finance system), dark mode-এ শুরু হয় আর topbar-এর বোতামে light-dark বদলানো যায়। KPI: cash, burn, runway। Chart: cash in আর out, খরচের ভাগ, সবচেয়ে বড় খরচ।

![পরে](img/11-after-finance-dark.jpg)

**৩. "AI agent platform, small table at the bottom"**: Abotix (frame আর rail), দিনে কত run, কোন model-এ কত, সবচেয়ে ব্যস্ত agent।

![পরে](img/13-after-agent.jpg)

**৪. "Login and sign-up pages"**

আগে: login চাইলে পুরো একটা dashboard দিত।

![আগে](img/04-baseline-login.jpg)

পরে: আসল login আর sign-up পেজ। Validation, অপেক্ষার অবস্থা, ভুল-বার্তা আর দুই mode-এর মধ্যে বদল কাজ করে।

![পরে](img/16-after-login.jpg)

**৫. "Settings page for my app"**: Settings খুলেই শুরু হয়। Section-ভাগ, না-সেভ-করা পরিবর্তনের বার্তা, "Danger zone" আর নিশ্চিত করার modal আছে।

![পরে](img/15-after-settings.jpg)

**৬. State:** প্রতিটা পেজে loading skeleton, empty আর error (আবার চেষ্টার বোতামসহ) আছে। URL-এ `?state=error` দিলে দেখা যায়।

![error state](img/12-after-error-state.jpg)

**৭. মোবাইল:** ছোট পর্দায় sidebar-এর বদলে উপরে tab আসে, আর card-গুলো একটার নিচে একটা বসে।

![মোবাইল](img/17-after-mobile.jpg)

**৮. KPI card (component):** আগে compile হতো না, এখন হয়, আর সাথে ব্যবহারের উদাহরণও আসে।

![KPI card](img/18-after-kpi-card.png)

## কী বদলেছে (টেকনিক্যাল)

### ধাপ ১: জরুরি মেরামত
- **ভাঙা import ঠিক:** core component-গুলোর ফাইল এখন `components/ui/…` আর `lib/utils.ts`-এ লেখা হয়, যেখান থেকে code import করে। আগে ২৮টা core component-এর একটাও compile হতো না, আর `init_project` একটা খালি `icons.tsx` লিখত।
- **উত্তর ছোট:** প্রতিটা উত্তর প্রায় ২৪ হাজার token থেকে নেমে **প্রায় ৫.৫ হাজার token**।
  - Shell kit এখন MCP server-ই দেয় (`/kit/…`), এজেন্ট একটা command চালিয়ে নিয়ে নেয়।
  - বড় template (১ লাখ অক্ষরের বেশি) আসে ১৫ মিনিটের signed download link হিসেবে।
  - যে এজেন্ট command চালাতে পারে না, সে `inline_kit: true` বা `inline: true` দিয়ে আগের মতো সরাসরি পাবে।
- **ব্যবহারের উদাহরণ:** প্রতিটা core component-এর সাথে কোন props দিতে হয় তার উদাহরণ আসে (site-এর demo থেকে), সাথে import লাইন আর ইনস্টল command।
- **`audit_ui` ঠিক:** আমাদের নিজের library ফাইলে আর ভুল ধরে না, শুধু এজেন্টের লেখা code পরীক্ষা করে।
- **`get_chart` ঠিক:** props আর ব্যবহারের উদাহরণ দেখায়।

### ধাপ ৩: ডিজাইনের মান
- **৯টা product "রেসিপি":** analytics, CRM, AI, finance, e-commerce, projects, security, marketing আর support। প্রতিটার নিজস্ব KPI, chart, ভাগের chart, ranked তালিকা আর মানানসই system-এর ক্রম আছে।
- **Page-এর ধরন চেনে:** login চাইলে login পেজ, settings চাইলে settings খুলে শুরু, list চাইলে list খুলে শুরু।
- **Dark mode:** "dark" বললে dark-এ শুরু হয়। সব system-এ topbar থেকে বদলানো যায় (Vantage শুধু dark)। Dark-এর রং নিরপেক্ষ ধূসর, brand রঙে রাঙানো নয়, আমাদের নিয়ম মেনে।
- **Kit-এ নতুন:**
  - Chart: `AreaTrend` (hover tooltip, আগের সময়ের সাথে তুলনা), `BarTrend` (stacked), `Donut`, `BarList` আর `Sparkline`। রং system-এর accent থেকে আসে, আর axis-এ গোল সংখ্যা।
  - `EmptyState`, `ErrorState`, `Skeleton` আর `useDemoStatus`।
  - তৈরি পেজ: `EntityPage`, `SettingsPage`, `AuthScreen`।
- **ছোট পেজ ফাইল:** list আর settings-এর code kit-এ সরিয়েছি, তাই এজেন্টের হাতে আসা পেজ ফাইল ছোট আর পড়তে সহজ।

### Eval-এর ব্যবস্থা (নতুন)
- `apps/mcp/eval/cases.json`: ১০টা প্রম্পট।
- `apps/mcp/eval/run.mjs`: MCP-কে এজেন্টের মতো চালায়, setup command চালায়, প্রতিটা ফল আলাদা app হিসেবে লিখে compile করে।
- `apps/mcp/eval/score.mjs`: ১০০ নম্বরের স্কোর।
- ফল জমা থাকে `apps/mcp/eval/results/`-এ (baseline, step1, step3)।
- Preview: `http://localhost:5190/?v=eval:01-saas` (আর `02-crm` থেকে `10-pm` পর্যন্ত)।

## যা এখনো বাকি (সৎ তালিকা)

১. **ধাপ ২ বাকি (AI-কে বোঝানো):** server instructions পুরো নতুন করে লেখা, tool গোছানো, `/ingot-ui:dashboard` slash command আর ডিজাইন গাইড হিসেবে resource।
২. **ধাপ ৪ বাকি:** search-এ component-এর ছবি।
৩. **ধাপ ৫ বাকি:** deploy-এর আগে eval বাধ্যতামূলক করা (script তৈরি, শুধু নিয়ম বসানো বাকি)।
৪. **System-এর নিজের chart-স্টাইল:** kit-এর chart পরিষ্কার আর সব system-এ মানায়, কিন্তু আমাদের template-এর মতো নিজস্ব স্টাইল নেই (যেমন Loopo-র capsule bar বা hatch)। পরের ধাপে প্রতিটা system-এর chart-এর স্বাদ theme-এ আনা যায়।
৫. **Project management-এর নিচের table:** issue না দেখিয়ে "reports" দেখায়। এটা ছোট ঠিক।
৬. **Login পেজ:** কাজ করে, কিন্তু সাদামাটা। পাশে product-এর ছবি বা বিবরণসহ split layout হলে ভালো হয়।
৭. **Demo data:** নাম আর সংখ্যা এখনো demo। এজেন্টকে বলা আছে প্রোডাক্ট অনুযায়ী বদলাতে।

## Deploy করার আগে যা লাগবে
- MCP-র নতুন secret `DL_SECRET` (বড় ফাইলের download link-এর জন্য) সেট করতে হবে: `cd ~/Documents/FoundryUI/apps/mcp && npx wrangler secret put DL_SECRET`।
- তারপর `npm run deploy`। Kit, theme আর উদাহরণ deploy-এর সময় নিজে তৈরি হয়।
- এটা শুধু MCP worker, web site-এ কোনো পরিবর্তন নেই।

---

## ধাপ ২ এর ফল (১৯ ডিসেম্বর ২০২৬): আসল এজেন্ট দিয়ে টেস্ট

এবার স্ক্রিপ্ট দিয়ে নয়, আসল Claude এজেন্টকে সাধারণ ইউজারের মতো ছোট প্রম্পট দিয়েছি। এজেন্ট শুধু MCP-র instructions পড়ে নিজে ঠিক করেছে কী করবে, শেষে জানিয়েছে কোথায় আটকেছে।

**যা বদলেছে**
- **Server instructions নতুন করে লেখা:** ইউজার কী চায় সেই অনুযায়ী ৫টা পথ, প্রতিটা tool-এর argument-এর নাম, আর "কখনো না"-র তালিকা।
- **Slash command (MCP prompts) ৪টা:**
  - `dashboard`: যেকোনো ব্রিফ থেকে পুরো অ্যাপ।
  - `page`: চলতি অ্যাপে নতুন পেজ।
  - `component`: একটা component যোগ করা।
  - `review`: ডিজাইন চেকলিস্ট দিয়ে রিভিউ, তারপর ঠিক করা।
- **Resource ২টা (দরকার হলেই পড়ে, তাই context ভরে না):**
  - `ingot://guide/dashboards`: ১০+ বছরের প্রোডাক্ট ডিজাইনারের চেকলিস্ট (shell, কোন প্রোডাক্টে কোন KPI, state, মান)।
  - `ingot://guide/systems`: কোন কাজে কোন system।
- **Tool description:** প্রতিটা tool-এ "কখন ব্যবহার করবে" লেখা, আর read-only চিহ্ন দেওয়া, যাতে এজেন্ট কম permission চায়।
- **`scaffold_screen` `preview: true`:** বানানোর আগে শুধু plan দেখায় (system, sidebar, KPI, chart)। মাত্র ~৬০০ অক্ষর।
- **"এখন একটা পেজ যোগ করো"-র জন্য আলাদা পথ:** এজেন্ট পুরো অ্যাপ নতুন করে না বানিয়ে আগের অ্যাপেই পেজ যোগ করে। আগে পুরো অ্যাপটাই আবার বানাত।
- **Bug ঠিক:**
  - system বদলালেও suggestion আগের system থেকে আসছিল (Axon অ্যাপে Nuvio component)।
  - audit_ui `#10482`-এর মতো অর্ডার নম্বরকে রং ভাবত।
  - PM ড্যাশবোর্ডের নিচের table-এ issue-র বদলে "reports" দেখাত।
  - Product list-এ অদরকারি "Owner" কলাম আসত, এখন বাদ দেওয়া যায়।
  - Rules ফাইল (CLAUDE.md ইত্যাদি) এখন বেছে নেওয়া system অনুযায়ী লেখা হয়।

**এজেন্ট টেস্ট**

| প্রম্পট | এজেন্ট যা করল | ফল |
|---|---|---|
| "Build me a CRM dashboard. Use Ingot UI." | instructions → scaffold_screen → setup → audit | Axon-এ পুরো CRM, compile হয়, audit-এ ০ সমস্যা |
| "my bakery needs an admin… dark theme pls" | preview দেখে নিল → scaffold → বেকারির ডেটা বসাল → audit | dark Loopo, অর্ডার আর কাস্টমার |
| তারপর "now add a page for our products… stock levels" | **আগে:** আবার scaffold, পুরো অ্যাপ নতুন হয়ে যেত। **এখন:** আগের অ্যাপেই Products পেজ যোগ | category, stock, স্টক অনুযায়ী ট্যাব, সব compile হয় |

১০টা প্রম্পটের স্ক্রিপ্টেড eval আগের মতোই **৯৬.৩**, কিছু ভাঙেনি।

![agent CRM](img/20-agent-crm.jpg)
![agent bakery dark](img/21-agent-bakery-dark.jpg)
![agent bakery products](img/22-agent-bakery-products.jpg)

**এখনো বাকি**
- ধাপ ৪: search-এ ছবি।
- ধাপ ৫: deploy-এর আগে eval বাধ্যতামূলক।
- প্রতিটা system-এর নিজস্ব chart-স্টাইল।
- আরো সাজানো login পেজ।
- Kit-এ stock bar বা progress-এর আলাদা component।

---

## v3 প্ল্যান (১৯ ডিসেম্বর): সবকিছু লাইব্রেরি থেকে, কিছুই নিজে বানানো নয়

**মালিকের মতামত:** রেজাল্ট বাজে।
- KPI আর chart MCP নিজে বানাচ্ছে, অথচ Ingot-এ শত শত KPI আছে।
- লেআউটের নিচে অনেক ফাঁকা জায়গা থেকে যাচ্ছে।
- ডিজাইনের নিয়ম মানা হচ্ছে না।
- ইউজার MCP-র ভেতরেই KPI বা chart বদলাতে পারছে না।
- আমাদের template-এর মানে আনতে হবে।

**কী পেলাম (গবেষণা):**
- লাইব্রেরিতে ২৩১টা template পেজ আছে, এর মধ্যে ১৭৩টার Tailwind ভার্সন আছে।
- আলাদা component হিসেবে আছে ২১৭টা KPI, ৫০৩টা chart, ৪১০টা table বা list, ১০৯টা sidebar বা topbar।
- সবগুলো Figma-র সাথে মিলিয়ে দেখা (৯৯%-এর বেশি মিল), আর লেখা বদলানো যায় `data` দিয়ে।
- একটা template-এর প্রতিটা অংশই আলাদা component হিসেবে লাইব্রেরিতে আছে। যেমন Axon Analytics: Sidebar, Top bar, Page header, KPIs, Runs over time, Workflows table।
- নিচের ছবিটা কোনো বদল ছাড়াই সরাসরি লাইব্রেরি থেকে নেওয়া Axon template:

![Axon template straight from the library](img/30-template-axon-analytics.jpg)

**নতুন পদ্ধতি:**
1. **System আর template বাছাই:** ব্রিফ পড়ে সেই কাজের সবচেয়ে কাছের system আর তার আসল template পেজ বাছবে। প্রতিটা system-এর নিজের domain আছে (Axon automation, Montra finance…)। আমার বানানো recipe বাদ।
2. **লাইব্রেরি থেকেই পেজ:** পেজটা হবে লাইব্রেরির component দিয়ে, template-এর নিজের grid-এ সাজানো। তাই ফাঁকা জায়গা থাকবে না।
   - Sidebar, Top bar, Page header, KPI, chart, table সব লাইব্রেরি থেকে।
   - MCP শুধু `data`-তে ইউজারের প্রোডাক্টের লেখা বসাবে।
3. **প্রতিটা sidebar আইটেম:** সেই system-এর আসল template পেজ (Workflows, Runs & Logs…)।
4. **বদলের অপশন:** প্রতিটা অংশের (KPI, মূল chart, পাশের chart, table) জন্য একই system-এর অন্য বিকল্প দেবে, ছবির লিংকসহ। এজেন্ট ইউজারকে দেখাবে "এই chart-টা এগুলোর যেকোনোটায় বদলানো যায়"। নতুন tool `swap_part` এক কমান্ডে বদলে দেবে।
5. **Kit শুধু আচরণের জন্য:** sidebar-এ ক্লিক করলে পেজ বদলানো, theme, loading/empty/error। দেখতে কেমন হবে তার সব লাইব্রেরি থেকে।
6. **নিয়ম বাধ্যতামূলক:**
   - audit_ui-তে নতুন চেক: লাইব্রেরির বাইরের নিজের বানানো UI, ফাঁকা জায়গা, আর ভুল system-এর component।
   - প্রতিটা ফলাফল template-এর পাশে রেখে screenshot দিয়ে তুলনা করা হবে।
7. **Eval-এ "template-এর সাথে মিল":** স্কোর মাপবে আসল template-এর কত কাছে গেল। শুধু কাঠামো ঠিক আছে কিনা, তা আর না।

**এক জায়গায় সমস্যা:** লাইব্রেরির পার্টগুলো ১৪৪০px ফিক্সড ক্যানভাসে বানানো, আর chart-এর বারগুলো ছবির মতো আঁকা। ফলে সংখ্যা বদলালে বার বদলায় না। সমাধান দুটো, প্রথমটা আমি নিতে চাই:
- (ক) পার্টগুলো `w-full` করে চওড়া অনুযায়ী মানিয়ে নেবে। আর chart-গুলোকে আমরা একবার data-চালিত করব, লাইব্রেরিতেই, সব system-এর জন্য।
- (খ) যেমন আছে তেমনই দেব: ছবির মতো নিখুঁত, কিন্তু ফিক্সড সাইজ, আর chart শুধু দেখার জন্য।

### v3 প্রথম ধাপের ফল: template থেকে অ্যাপ

এখন MCP যা দেয়, তার সবকিছু লাইব্রেরি থেকে আসে:
- **আসল template পেজ:** system-এর আসল template পেজ, পুরো অ্যাপ হিসেবে। প্রতিটা sidebar আইটেমে ক্লিক করলে সেই system-এর আসল পেজ খোলে।
- **লেখা বদল শুধু `DATA` দিয়ে:** লেখা, সংখ্যা আর table-এর সারি বদলানো যায় `DATA` দিয়ে। layout কেউ ছোঁয় না।
- **প্রতিটা কার্ড বদলানো যায়:** KPI, chart, table বা list, যেটাই হোক, `swap_part` দিয়ে একই system-এর অন্য পার্টে বদলানো যায়।
  - বিকল্প শুধু সেগুলোই আসে যেগুলো জায়গার মাপে বসে, তাই layout ভাঙে না।
  - প্রতিটা বিকল্পের ছবির লিংক থাকে।
- **কোন system:** প্রতিটা system-এর domain অনুযায়ী বাছে, যেমন CRM বা ব্যবসা হলে Vantage, ফাইন্যান্স হলে Montra, security হলে Veriq।
- **সংখ্যার হিসাব:** ১৭৩টা template, ৯৪৩টা বদলানো যায় এমন কার্ড, ৮৪১টা বিকল্প পার্ট (সবগুলোর ছবি আছে)।
- **ফাঁকা জায়গা নেই:** পেজ পুরো চওড়া ভরে দেখায়।

**আসল এজেন্ট টেস্ট:** প্রম্পট ছিল "Build me a CRM dashboard for my design agency", তারপর "একটা chart বদলে দাও"। এজেন্ট CRM-এর লেখা বসিয়েছে, তারপর "Revenue by service" কার্ডটা বদলে দিয়েছে, সেটা জায়গার মাপে ঠিক বসেছে:

![v3 agent CRM](img/31-v3-agent-crm-montra.jpg)

Axon-এর আসল template, পুরো চওড়া ভরে, আর sidebar থেকে "Runs & Logs" খোলা:

![v3 axon](img/32-v3-axon-fit.jpg)
![v3 axon nav](img/33-v3-axon-nav-runs.jpg)

**টেস্টে যা ধরা পড়ল, ঠিক করেছি:**
- "invoices" শব্দ থাকায় CRM finance system-এ চলে যাচ্ছিল। এখন CRM অগ্রাধিকার পায়।
- table-এর সারি বদলানো যেত না। এখন `DATA`-তে লেখা, সংখ্যা আর সারি সব বদলানো যায়।
- sidebar-এর নাম বদলালে navigation ভেঙে যেত। এখন নাম বদলালেও কাজ করে।
- swap-এর বিকল্পে ভুল মাপের কার্ডও আসত। এখন শুধু মাপে বসে এমনগুলো আসে।
- token CSS যোগ করার ধাপটা চোখে পড়ত না। এখন আলাদা ধাপ হিসেবে দেখায়।

**(ক)-এর বাকি অংশ, এখনো হয়নি:**
1. **আসল responsive reflow:** এখন পেজ আনুপাতিক হারে চওড়া ভরায়, ডেস্কটপে নিখুঁত। কিন্তু মোবাইলে কার্ডগুলো নিচে নিচে নামে না।
2. **chart data দিয়ে চালানো:** বারগুলো এখনো ছবির মতো আঁকা, সংখ্যা বদলালে বার বদলায় না।
3. **যে template-এ কার্ড ধরা পড়েনি:** ২৬টা template-এ একটাও কার্ড ধরা পড়েনি (flat ডিজাইন)।
4. **eval:** template-এর সাথে মিল মাপার জন্য eval নতুন করে লেখা।

### v3.1: মোবাইল reflow, data দিয়ে chart, নাম ধরে কার্ড বদল

- **মোবাইল আর ট্যাবলেট (১০০০px-এর নিচে):**
  - template-এর নিজের কার্ডগুলো নিচে নিচে সাজানো হয়। KPI প্রতি সারিতে দুটো (ট্যাবলেটে চারটা), chart আর table পুরো চওড়া জুড়ে।
  - উপরে ছোট একটা bar থাকে, তার মেনুতে সব পেজ।
  - ডিজাইন template-এরই, শুধু সাজানো বদলায়।
- **Chart data দিয়ে চলে:**
  - ৩৬টা bar chart এখন `CHARTS` দিয়ে আসল data নেয়: কয়েকটা series, প্রতিটা কলামে একটা মান, আর axis-এর সবচেয়ে বড় মান।
  - বারের রং, আকার আর গোল কোণ template-এর মতোই থাকে।
  - line, area আর donut chart এখনো আঁকা আকারেই আছে।
- **নাম ধরে কার্ড বদল:**
  - ইউজার কার্ডের নাম ধরে বলতে পারে ("Top exception reasons বদলাও")। `swap_part` সেই কার্ড খুঁজে বের করে মাপে বসে এমন বিকল্প দেয়।
  - বিকল্প আসে লাইব্রেরির আলাদা পার্ট থেকে, আর একই system-এর অন্য পেজের কার্ড থেকে (যেমন Vantage-এর Active customers-এর জায়গায় MRR, ARPU বা Churn)।
  - ৯৪৩টা কার্ডের মধ্যে ৮৮৯টার এখন অন্তত একটা বিকল্প আছে।
- **ইউজারকে বাছতে দেওয়া:** এজেন্টকে বলা আছে Claude Code-এর প্রশ্নের বক্সে (AskUserQuestion) বিকল্পগুলো দেখাতে।
  - MCP সার্ভার নিজে কাজের মাঝখানে ইউজারকে প্রশ্ন করতে পারে না (elicitation), কারণ আমাদের সার্ভার stateless।
  - সেটা চাইলে Cloudflare Durable Object দিয়ে session যোগ করতে হবে। এটা আলাদা কাজ।

**আসল এজেন্ট টেস্ট:** প্রম্পট ছিল "Relay, ফাইন্যান্স টিমের automation tool। প্রতিদিন কত invoice প্রসেস হয় আর কত সময় বাঁচে দেখাও", তারপর "Top exception reasons কার্ডটা বদলাতে চাই"।

![relay desktop](img/34-v31-relay-desktop.jpg)
![relay mobile](img/35-v31-relay-mobile.jpg)
![chart from data](img/36-v31-chart-from-data.png)

**এখনো বাকি:**
- Line, area আর donut chart data দিয়ে চালানো।
- Logo আর ব্র্যান্ডের নাম (যেমন "Axon") `DATA` দিয়ে বদলানো যায় না।
- ৫৪টা কার্ডের কোনো বিকল্প নেই।
- ২৬টা flat template-এ কার্ড ধরা পড়ে না।
- মোবাইলে KPI একটু ছোট দেখায়।
- eval নতুন করে লেখা।

### v3.2: line, area আর donut chart data দিয়ে চলে, যেকোনো লেখা বদলানো যায়

- **Line/area chart (১৬টা):**
  - template-এর নিজের curve, রং আর gradient রেখে `CHARTS` দিয়ে আসল data আঁকা হয়। Point যতগুলো খুশি দেওয়া যায়।
  - Grid থাকলে `max`/`min` দিয়ে axis মেলে। Sparkline হলে card-এর মাপে নিজে থেকে বসে যায়।
  - লাইনের উপরের dot আর marker (শেষ বিন্দু, "Summer low") নতুন লাইনের সাথে সরে।
- **Donut:** প্রতিটা segment data অনুযায়ী আঁকা হয়, template-এর নিজের gap রেখে। এখনো একটাই donut (axon) ধরা পড়ে; বাকি system-গুলোতে progress ring আঁকা।
- **ঝুঁকির chart আঁকা আকারেই থাকে:** যেখানে একই রঙে কয়েকটা টুকরো (আসল + forecast band + dashed forecast), যেমন Montra Cash projection, সেগুলো ইচ্ছা করেই data দিয়ে চালানো হয় না। অর্ধেক সরে যাওয়া chart ভুল দেখায়। এজেন্টকে বলা আছে দরকার হলে card বদলাতে।
- **`TEXT`:** পেজের যেকোনো দেখা লেখা (pill, axis label, legend, সংখ্যা) তার এখনকার লেখা ধরে বদলানো যায়, যেমন `{ "18,000": "10,500" }`। এজেন্টকে বলা আছে template ফাইল কখনো edit না করতে।
- **ফাইল ছোট:** প্রতিটা card এখন একবার লেখা হয়, ডেস্কটপ আর মোবাইল দুটোই সেটা ব্যবহার করে। ফাইল ২ গুণ থেকে নেমে আসলের প্রায় সমান (৩১.১ → ৩২.৪ MB, সব template মিলিয়ে)।
- **মোবাইল fix:** সারির প্রথম KPI এখন পাশের KPI-র মাপ নেয় (আগে পুরো সারির চওড়া নিয়ে ছোট হয়ে যেত)।
- **Typecheck:** ১৭৩টা template-ই ০ error।
- **Local dev:** `npm run dev` এখন `--infer-origin-from-routes=false` দিয়ে চলে। ফলে local-এ download link localhost-এ যায় (live-এ কোনো সমস্যা ছিল না)।

**এজেন্ট টেস্ট (Kiln Letters, ২,০০০ → ৯,৪০০ subscriber):**
- এজেন্ট শুধু `DATA`, `TEXT` আর `CHARTS` দিয়ে কাজ করেছে, কোনো template ফাইল ছোঁয়নি।
- Axis ০–১২K, লাইন আর marker data-র সাথে মেলে।

![kiln](img/41-v32-kiln-agent.jpg)
![line + axis](img/37-line-from-data-axis-text.png)
![mobile](img/38-mobile-line-from-data.jpg)
![sparklines](img/39-sparklines-from-data.png)
![donut](img/40-donut-from-data.png)

**এখনো বাকি:** v3.3-এ ঠিক করা হয়েছে (নিচে)।

### v3.3: বাকি ফাঁকগুলো বন্ধ

- **Line-এর নিচের bar (Loopo weekly signups):** নিজের data নেয় `bars` দিয়ে, যেমন `{ series: [[…]], bars: [[…]], barMax }`। Hatched (ভেতরে নকশা-কাটা) bar আর উপরের ছোট cap দুটোই data-র সাথে ওঠে-নামে।
- **সব system-এর bar:** gradient রঙের bar এখন ধরা পড়ে, আর পেছনের track bar (খালি অংশ) আঁকা অবস্থাতেই থাকে।
  - Track থাকলে `max` = পুরো track।
  - প্রতি কলামে একটা bar কিন্তু কয়েকটা কলাম অন্য রঙে হলে, সেটা একটাই series। Highlight রং যেমন আঁকা তেমন থাকে।
  - সমান মাপের tick (progress meter) এখন আর bar chart হিসেবে ধরা হয় না।
  - মোট ৪৩টা bar chart।
- **Chart-এর নোট (pill):** যে marker-এর পাশে নোট, নোটটা তার ছোট pointer-সহ সেই marker-এর সাথে সরে। ৯টা card-এ এটা কাজ করে, যেমন "Summer low", "Goal reached"।
- **Progress ring আর track donut (২০টা):** Figma থেকে আসা আকার (outlined stroke) data দিয়ে আসল গোল-মাথা stroke হিসেবে নতুন করে আঁকা হয়।
  - Montra goals, Vigil response time: `[value]`, `max` (default 100)।
  - Montra "By type", Abotix "Model mix", Vantage walk-ins: কয়েকটা segment, template-এর নিজের gap রেখে।
  - Spendix "Total · April": `max` = budget, বাকিটা খালি track থাকে।
- **`audit_ui`:** `TEXT` map-এর key-তে template-এর নিজের "·" থাকলে আর flag করে না।
- **Typecheck:** ১৭৩টা template-ই ০ error।

![loopo](img/42-loopo-bars-pills-from-data.jpg)
![goal rings 90/15/50/100](img/43-montra-goal-rings.png)
![track donut 50/30/12/8](img/44-montra-track-donut.png)
![budget ring 15.5K of 25K](img/45-spendix-budget-ring.png)

**এখনো যা হয় না:**
- একই রঙের কয়েকটা টুকরোর জটিল chart (Montra Cash projection-এর actual + band + forecast) আঁকা আকারেই থাকে।
- Ring-এর মাঝের সংখ্যা ("87%") নিজে থেকে বদলায় না। এজেন্ট `DATA`/`TEXT` দিয়ে বদলায়, instructions-এ এটা বলা আছে।
