/**
 * Search vocabulary for the library (owner 2026-12-19: "people search and can't find components we have").
 *
 * The harvested `keywords` of a Figma component are the words drawn inside it ("Discard, Save changes"), not the words
 * people search with ("confirm dialog", "payment", "login"). These concepts bridge the two:
 *   - scripts/search-tags.mjs reads a component's name (and its drawn words) and gives it 10 tags from here;
 *   - lib/search-engine.ts uses ALIASES to read a query the way people type it ("popup", "signin", "graph").
 *
 * A concept: `re` is tested on the lower-case component name (strong) and on its drawn words (weak);
 * `tags` are what a person would type to find it, most specific first. `nameOnly` concepts never fire on drawn
 * words: "card", "row" or "run" inside a screenshot says nothing about what the component is.
 */

/** @type {{ re: RegExp; tags: string[]; nameOnly?: boolean }[]} */
export const CONCEPTS = [
  // ── Auth ────────────────────────────────────────────────────────────────
  { re: /\b(sign ?in|log ?in|login|signin)\b/, tags: ["login", "sign in", "authentication", "auth page", "signin form"] },
  { re: /\b(sign ?up|signup|register|registration|create (an )?account)\b/, tags: ["sign up", "register", "create account", "authentication", "signup form"] },
  { re: /\b(forgot|reset) ?password|\bpassword\b/, tags: ["forgot password", "reset password", "password", "authentication", "account recovery"] },
  { re: /\b(2fa|two[- ]factor|otp|one[- ]time code|verification code|passcode|mfa)\b/, tags: ["2fa", "otp", "verification code", "two factor", "security"] },
  { re: /\b(sso|saml|oauth)\b/, tags: ["sso", "single sign on", "authentication", "security"] },
  { re: /\b(session|sessions|device|devices)\b/, tags: ["sessions", "devices", "security", "account"], nameOnly: true },

  // ── Money ───────────────────────────────────────────────────────────────
  { re: /\b(credit|debit|virtual|physical|bank|company|corporate|expense) cards?\b|\bcard (widget|number|details|holder)\b|\bcards? (list|program|controls?|limit)\b/, tags: ["credit card", "payment card", "bank card", "card widget", "billing"] },
  { re: /\bwallets?\b/, tags: ["wallet", "balance", "payment methods", "money", "finance"] },
  { re: /\bbalances?\b/, tags: ["balance", "account balance", "wallet", "finance"] },
  { re: /\b(payment methods?|payment|payments|pay|checkout)\b/, tags: ["payment", "checkout", "billing", "payment method", "transaction"] },
  { re: /\bpayouts?\b/, tags: ["payout", "transfer", "payments", "finance"] },
  { re: /\b(invoice|invoices|receipt|receipts)\b/, tags: ["invoice", "billing", "receipt", "payment", "accounting"] },
  { re: /\b(billing)\b/, tags: ["billing", "invoice", "payment", "subscription", "plan"] },
  { re: /\b(subscription|subscriptions|pricing|plans?|upgrade|seats?|tier)\b/, tags: ["pricing", "subscription", "plan", "upgrade", "billing"], nameOnly: true },
  { re: /\b(refund|refunds|dispute|disputes|chargeback)\b/, tags: ["refund", "dispute", "payment", "transactions"] },
  { re: /\b(transaction|transactions|ledger|transfer|transfers)\b/, tags: ["transactions", "payments", "ledger", "finance", "history"] },
  { re: /\b(budget|budgets|spend|spending|expense|expenses|reimburse\w*)\b/, tags: ["budget", "spending", "expenses", "finance", "cost"] },
  { re: /\b(revenue|mrr|arr|sales|income|earnings|profit)\b/, tags: ["revenue", "sales", "income", "mrr", "finance"] },
  { re: /\b(cash|cash ?flow|runway|forecast|forecasts)\b/, tags: ["cash flow", "forecast", "finance", "runway"] },
  { re: /\b(gift|coupon|discount|promo|voucher)\b/, tags: ["coupon", "discount", "gift card", "promotion"] },
  { re: /\b(credits|credit balance|credit usage|quota|tokens? used|usage limit)\b/, tags: ["credits", "usage", "quota", "limits", "billing"], nameOnly: true },

  // ── Charts ──────────────────────────────────────────────────────────────
  { re: /\b(bar|bars|column|columns|capsule|histogram)\b.*\b(chart|graph)\b|\bbar ?chart\b|\bcapsule bars\b|\bhistogram\b/, tags: ["bar chart", "column chart", "chart", "graph", "data visualization"] },
  { re: /\bline ?(chart|graph)\b|\btrends?\b|\btrend ?line\b|\bsparklines?\b|\bspark\b/, tags: ["line chart", "trend", "sparkline", "chart", "graph"], nameOnly: true },
  { re: /\barea\b.*\b(chart|graph)\b/, tags: ["area chart", "chart", "trend", "graph"] },
  { re: /\b(donut|doughnut|pie|ring)\b/, tags: ["donut chart", "pie chart", "breakdown", "chart", "share"], nameOnly: true },
  { re: /\bfunnel\b/, tags: ["funnel", "conversion", "funnel chart", "chart", "pipeline"] },
  { re: /\b(heat ?map|heatmap|heat cells?|punch ?card)\b/, tags: ["heatmap", "calendar heatmap", "activity grid", "chart"] },
  { re: /\b(gauge|dial|speedometer)\b/, tags: ["gauge", "meter", "progress", "chart", "score"] },
  { re: /\b(meter|progress|completion|percent)\b/, tags: ["progress bar", "meter", "progress", "percentage"], nameOnly: true },
  { re: /\b(scatter|bubble)\b/, tags: ["scatter plot", "bubble chart", "chart", "correlation"] },
  { re: /\bradar|spider\b/, tags: ["radar chart", "spider chart", "chart", "comparison"] },
  { re: /\b(stacked|stack)\b.*\b(chart|bars?)\b/, tags: ["stacked bar chart", "stacked chart", "chart", "breakdown"] },
  { re: /\b(sankey|flow chart|treemap)\b/, tags: ["sankey", "treemap", "chart", "flow"] },
  { re: /\b(breakdown|distribution|split|allocation|mix)\b/, tags: ["breakdown", "distribution", "split", "chart"], nameOnly: true },
  { re: /\b(chart|graph|plot)\b/, tags: ["chart", "graph", "data visualization", "analytics"], nameOnly: true },

  // ── Metrics ─────────────────────────────────────────────────────────────
  { re: /\b(kpi|kpis|metric|metrics|stat|stats|statistic|scorecard)\b/, tags: ["kpi", "metric card", "stat card", "statistics", "dashboard card"] },
  { re: /\b(overview|summary|snapshot|at a glance)\b/, tags: ["overview", "summary", "dashboard", "snapshot"], nameOnly: true },
  { re: /\b(leaderboard|ranking|ranked|top \d+|top)\b/, tags: ["leaderboard", "ranking", "top list", "ranked list"], nameOnly: true },
  { re: /\b(goal|goals|target|targets|okr|okrs|milestone)\b/, tags: ["goals", "targets", "okr", "progress"] },
  { re: /\b(delta|change|growth|increase|decrease)\b/, tags: ["growth", "change", "trend", "delta"], nameOnly: true },

  // ── Analytics domains ───────────────────────────────────────────────────
  { re: /\b(traffic|visitors?|sessions|page ?views?|bounce|referr\w*|utm)\b/, tags: ["web analytics", "traffic", "visitors", "page views", "sources"] },
  { re: /\b(retention|cohort|cohorts|churn)\b/, tags: ["retention", "cohort", "churn", "analytics"] },
  { re: /\b(conversion|ctr|click[- ]?through|open rate|engagement)\b/, tags: ["conversion rate", "engagement", "ctr", "analytics"] },
  { re: /\b(audience|subscribers?|followers?|growth)\b/, tags: ["audience", "subscribers", "growth", "followers"] },
  { re: /\b(channels?|sources?|attribution|attr)\b/, tags: ["channels", "sources", "attribution", "marketing"], nameOnly: true },
  { re: /\b(usage|consumption|activity)\b/, tags: ["usage", "activity", "analytics"], nameOnly: true },
  { re: /\b(analytics|insights?|report|reports|reporting)\b/, tags: ["analytics", "report", "insights", "dashboard"] },
  { re: /\b(export|download|csv)\b/, tags: ["export", "download", "csv", "report"] },

  // ── Marketing and content ───────────────────────────────────────────────
  { re: /\b(email|emails|newsletter|newsletters|inbox|mail|sent|send)\b/, tags: ["email", "newsletter", "email marketing", "inbox"] },
  { re: /\b(campaigns?|ads?|ad set|creatives?|briefs?|brand)\b/, tags: ["campaign", "marketing", "ads", "creatives", "brand"] },
  { re: /\b(posts?|social|content|articles?|blog|publish\w*)\b/, tags: ["content", "social media", "posts", "publishing"], nameOnly: true },
  { re: /\b(segments?|lists?|tags?)\b.*\b(audience|contacts?|subscribers?)\b|\bsegments?\b/, tags: ["segments", "audience", "targeting", "lists"] },

  // ── People ──────────────────────────────────────────────────────────────
  { re: /\b(team|teams|members?|people|staff|employees?|seats)\b/, tags: ["team members", "team", "users", "people", "user management"] },
  { re: /\binvite|invites|invitation\b/, tags: ["invite", "invite members", "team", "share", "onboarding"] },
  { re: /\b(roles?|permissions?|access|rbac|admin rights)\b/, tags: ["roles", "permissions", "access control", "rbac", "user management"] },
  { re: /\b(profile|account|user|users|avatar|person)\b/, tags: ["user profile", "account", "user", "avatar"], nameOnly: true },
  { re: /\b(customers?|clients?|contacts?|crm|leads?|accounts)\b/, tags: ["customers", "crm", "contacts", "clients", "leads"] },
  { re: /\b(vendors?|suppliers?|merchants?)\b/, tags: ["vendors", "suppliers", "merchants", "procurement"] },
  { re: /\b(approvals?|approve|approver|requests?|review)\b/, tags: ["approvals", "requests", "review", "workflow"], nameOnly: true },

  // ── Settings and system ─────────────────────────────────────────────────
  { re: /\b(settings?|preferences?|configuration|config|general)\b/, tags: ["settings", "preferences", "configuration", "settings page"] },
  { re: /\b(notifications?|notify|bell|inbox)\b/, tags: ["notifications", "alerts", "inbox", "notification center"] },
  { re: /\b(integrations?|connectors?|connect|apps?|marketplace|slack|github|notion|stripe|shopify|google|zapier|hubspot|salesforce|figma|jira|linear)\b/, tags: ["integrations", "connect apps", "third party", "app marketplace", "api"] },
  { re: /\b(api|api keys?|keys|tokens?|credentials?|sdk|webhooks?|developer)\b/, tags: ["api keys", "developer", "webhooks", "credentials", "api"] },
  { re: /\b(security|secure|encryption|privacy)\b/, tags: ["security", "privacy", "protection", "settings"] },
  { re: /\b(audit|logs?|history|events?|timeline|changelog|versions?|activity feed|feed)\b/, tags: ["activity log", "audit log", "timeline", "history", "events"] },
  { re: /\b(status|health|uptime|sla|incident|incidents|outage)\b/, tags: ["status", "health", "uptime", "monitoring", "incident"], nameOnly: true },
  { re: /\b(alerts?|warning|critical|severity|triage)\b/, tags: ["alerts", "warning", "severity", "monitoring", "incident"] },
  { re: /\b(help|support|docs|guide|faq|tickets?)\b/, tags: ["help", "support", "docs", "faq", "customer support"] },
  { re: /\b(onboarding|getting started|checklist|welcome|setup)\b/, tags: ["onboarding", "getting started", "checklist", "setup wizard"] },
  { re: /\b(steps?|stepper|wizard|progress steps)\b/, tags: ["stepper", "wizard", "multi step form", "steps", "onboarding"], nameOnly: true },
  { re: /\b(workspace|organization|org|switcher|tenant)\b/, tags: ["workspace switcher", "organization", "workspace", "account switcher"] },
  { re: /\b(share|sharing|link|links|copy link)\b/, tags: ["share", "share link", "collaboration", "permissions"], nameOnly: true },
  { re: /\b(delete|remove|archive|danger|destructive|discard|cancel)\b/, tags: ["delete", "confirmation", "destructive action", "danger zone"], nameOnly: true },
  { re: /\b(confirm|confirmation|are you sure)\b/, tags: ["confirmation dialog", "confirm", "alert dialog", "modal"] },
  { re: /\b(save|save bar|unsaved|changes)\b/, tags: ["save bar", "unsaved changes", "form actions", "save"], nameOnly: true },
  { re: /\b(compare|comparison|vs|diff|versus)\b/, tags: ["comparison", "compare", "diff", "versus"], nameOnly: true },

  // ── Work ────────────────────────────────────────────────────────────────
  { re: /\b(projects?|boards?|kanban|tasks?|todo|to-do|backlog|sprint|issues?)\b/, tags: ["project management", "kanban", "tasks", "board", "todo"] },
  { re: /\b(calendar|schedule|scheduled|scheduling|date|dates|agenda|booking|appointments?|events)\b/, tags: ["calendar", "schedule", "date picker", "events", "booking"] },
  { re: /\b(time|timer|clock|duration|hours)\b/, tags: ["time", "duration", "timer", "schedule"], nameOnly: true },
  { re: /\b(workflows?|automations?|automation|triggers?|pipelines?|nodes?|rules?|playbooks?|runs?)\b/, tags: ["workflow", "automation", "workflow builder", "pipeline", "rules"] },
  { re: /\b(files?|documents?|docs|attachments?|folders?|storage|media|assets?)\b/, tags: ["files", "documents", "file manager", "attachments", "storage"] },
  { re: /\b(upload|uploads|dropzone|drop zone|import)\b/, tags: ["file upload", "dropzone", "upload", "import", "drag and drop"] },
  { re: /\b(orders?|products?|inventory|shop|store|cart|ecommerce|catalog|sku)\b/, tags: ["ecommerce", "orders", "products", "inventory", "store"] },
  { re: /\b(map|maps|region|regions|location|locations|geo|country|countries|world|sites?|zones?)\b/, tags: ["map", "location", "regions", "geography", "sites"] },
  { re: /\b(chat|messages?|messaging|conversation|comments?|thread|replies|reply)\b/, tags: ["chat", "messages", "comments", "conversation", "messaging"] },
  { re: /\b(ratings?|reviews?|feedback|nps|csat|survey|stars?)\b/, tags: ["reviews", "ratings", "feedback", "nps", "survey"], nameOnly: true },

  // ── Security and video ──────────────────────────────────────────────────
  { re: /\b(cameras?|cam|cctv|video|live|stream|feed|footage|recording)\b/, tags: ["camera", "video", "cctv", "live feed", "surveillance"], nameOnly: true },
  { re: /\b(doors?|gates?|keyholders?|badges?|entry|access control)\b/, tags: ["access control", "door access", "physical security", "entry"], nameOnly: true },
  { re: /\b(threats?|vulnerabilit\w*|attacks?|pentests?|exploits?|cve|malware|phishing|risk|risks|findings?)\b/, tags: ["cybersecurity", "threats", "vulnerabilities", "risk", "security"] },
  { re: /\b(compliance|policy|policies|soc ?2|gdpr|iso|controls?|kyc|aml|verification|verify|identity)\b/, tags: ["compliance", "policies", "kyc", "verification", "identity"] },

  // ── AI ──────────────────────────────────────────────────────────────────
  { re: /\b(ai|assistant|copilot|gpt|llm|prompt|prompts|ask)\b/, tags: ["ai", "ai assistant", "prompt", "llm", "chatbot"] },
  { re: /\b(agents?|fleet|bots?)\b/, tags: ["ai agents", "agent", "automation", "bots"] },
  { re: /\b(evals?|evaluation|judges?|judge|scores?|scoring|regressions?|pass rate|benchmarks?)\b/, tags: ["evaluation", "evals", "scorecard", "benchmark", "llm testing"] },
  { re: /\b(models?|datasets?|traces?|tracing|simulations?|simulated|tokens|latency)\b/, tags: ["ai models", "datasets", "traces", "simulation", "machine learning"] },
  { re: /\b(generate|generated|generation|magic|sparkle|suggestions?|suggested|recommend\w*)\b/, tags: ["ai generation", "suggestions", "recommendations", "ai"], nameOnly: true },

  // ── UI patterns (what it is, by shape) ──────────────────────────────────
  { re: /\b(modal|dialog|popup|pop-up|lightbox)\b/, tags: ["modal", "dialog", "popup", "overlay"] },
  { re: /\b(drawer|sheet|slide[- ]?over|side ?panel)\b/, tags: ["drawer", "side panel", "sheet", "slide over"] },
  { re: /\b(dropdown|drop-down|menu|menus|submenu|context menu|kebab|more actions)\b/, tags: ["dropdown menu", "menu", "context menu", "actions menu"] },
  { re: /\b(popover|tooltip|tip|hint|flyout|hover ?card)\b/, tags: ["popover", "tooltip", "hover card", "flyout"] },
  { re: /\b(command|palette|cmdk|cmd ?k|spotlight|quick (search|find))\b/, tags: ["command palette", "cmdk", "search", "keyboard shortcut"] },
  { re: /\b(search|find|lookup)\b/, tags: ["search", "search bar", "search input", "filter"] },
  { re: /\b(filters?|filtering|facets?|sort|sorting|group by)\b/, tags: ["filters", "filter bar", "sort", "faceted search"] },
  { re: /\b(sidebar|side ?nav|snav|rail|navigation|nav|menu bar)\b/, tags: ["sidebar", "navigation", "side menu", "nav"] },
  { re: /\b(navbar|top ?bar|topbar|app ?bar|header bar)\b/, tags: ["navbar", "top bar", "header", "navigation"] },
  { re: /\b(breadcrumbs?)\b/, tags: ["breadcrumb", "navigation", "page path"] },
  { re: /\b(tabs?|segmented|seg|toggle group)\b/, tags: ["tabs", "segmented control", "tab bar", "switcher"] },
  { re: /\b(pagination|pager|page \d+ of)\b/, tags: ["pagination", "pager", "table footer"] },
  { re: /\b(page header|header|heading|title bar|hero)\b/, tags: ["page header", "header", "title", "page title"], nameOnly: true },
  { re: /\b(toolbar|action bar|bulk|bulk actions|selection bar)\b/, tags: ["toolbar", "bulk actions", "action bar", "table toolbar"] },
  { re: /\b(table|tables|data ?table|grid|spreadsheet)\b/, tags: ["data table", "table", "grid", "rows", "list"] },
  { re: /\b(row|rows)\b/, tags: ["table row", "list item", "row"], nameOnly: true },
  { re: /\b(cell|cells)\b/, tags: ["table cell", "cell", "data table"], nameOnly: true },
  { re: /\b(list|lists|queue|directory|feed|stack)\b/, tags: ["list", "list view", "queue", "items"], nameOnly: true },
  { re: /\b(card|cards|tile|tiles|panel|widget|block)\b/, tags: ["card", "panel", "widget", "dashboard card"], nameOnly: true },
  { re: /\b(empty|no data|no results|zero state|blank)\b/, tags: ["empty state", "no data", "placeholder", "blank state"] },
  { re: /\b(toast|snackbar|banner|callout|announcement)\b/, tags: ["toast", "banner", "notification", "alert message"] },
  { re: /\b(loading|skeleton|spinner|shimmer|loader)\b/, tags: ["loading", "skeleton", "spinner", "loading state"] },
  { re: /\b(error|failed|failure|404|500|offline)\b/, tags: ["error state", "error", "failed", "error message"], nameOnly: true },
  { re: /\b(success|done|completed|complete|congrat\w*)\b/, tags: ["success state", "success", "completed", "confirmation"], nameOnly: true },
  { re: /\b(button|buttons|btn|cta)\b/, tags: ["button", "cta", "action button", "primary button"] },
  { re: /\b(icon button|icon-button)\b/, tags: ["icon button", "button", "toolbar button"] },
  { re: /\b(badge|badges|chip|chips|pill|pills|tag|tags|label|labels|status chip)\b/, tags: ["badge", "chip", "tag", "pill", "status label"] },
  { re: /\b(avatar|avatars|avatar group|initials|people stack)\b/, tags: ["avatar", "avatar group", "user", "profile picture"] },
  { re: /\b(input|inputs|field|fields|text ?field|textarea|text area)\b/, tags: ["input", "text field", "form field", "textarea"] },
  { re: /\b(select|selector|picker|combobox|autocomplete|multiselect)\b/, tags: ["select", "dropdown select", "picker", "combobox"] },
  { re: /\b(checkbox|checkboxes|check)\b/, tags: ["checkbox", "check", "form control"], nameOnly: true },
  { re: /\b(radio|radios|option|options|choice)\b/, tags: ["radio button", "options", "choice", "form control"], nameOnly: true },
  { re: /\b(switch|toggle|toggles|on\/off)\b/, tags: ["switch", "toggle", "on off", "form control"] },
  { re: /\b(slider|range)\b/, tags: ["slider", "range", "range slider"], nameOnly: true },
  { re: /\b(form|forms)\b/, tags: ["form", "form layout", "inputs", "fields"] },
  { re: /\b(date ?picker|date range|range picker|period|month|week|day)\b/, tags: ["date range", "date picker", "period selector", "calendar"], nameOnly: true },
  { re: /\b(editor|rich text|markdown|canvas|builder|composer|code editor|wysiwyg)\b/, tags: ["editor", "builder", "rich text editor", "canvas"] },
  { re: /\b(code|snippet|terminal|json|yaml|cli)\b/, tags: ["code block", "code", "developer", "snippet"], nameOnly: true },
  { re: /\b(preview|thumbnail|gallery|image|images|photo|photos)\b/, tags: ["preview", "gallery", "image", "thumbnail"], nameOnly: true },
  { re: /\b(footer)\b/, tags: ["footer", "actions footer", "card footer"], nameOnly: true },
  { re: /\b(legend|axis|tooltip chart)\b/, tags: ["chart legend", "legend", "chart parts"], nameOnly: true },
  { re: /\b(divider|separator|spacer)\b/, tags: ["divider", "separator", "layout"] },
  { re: /\b(logo|brand mark|wordmark)\b/, tags: ["logo", "brand", "brand mark"] },
  { re: /\b(tokens?|colou?rs?|colou?r palette|typography|theme|spacing|radius|shadows?)\b/, tags: ["design tokens", "theme", "colors", "typography"], nameOnly: true },
];

/** What each category is, in the words people use for it. */
export const CATEGORY_TAGS = {
  Templates: ["dashboard template", "full page", "page template", "screen", "layout"],
  Navigation: ["navigation", "sidebar", "nav", "menu"],
  Headers: ["page header", "header", "top bar", "title"],
  "KPI and stats": ["kpi", "stat card", "metric", "statistics"],
  Charts: ["chart", "graph", "data visualization", "analytics"],
  "Tables and lists": ["table", "data table", "list", "rows"],
  "Cards and panels": ["card", "panel", "widget", "dashboard card"],
  Forms: ["form", "input", "fields", "form controls"],
  Editors: ["editor", "builder", "canvas", "composer"],
  "AI elements": ["ai", "ai chat", "prompt input", "chatbot", "llm"],
  Modals: ["modal", "dialog", "popup", "overlay"],
  Drawers: ["drawer", "side panel", "sheet", "slide over"],
  Menus: ["dropdown menu", "menu", "context menu", "actions"],
  Popovers: ["popover", "tooltip", "flyout", "hover card"],
  Feedback: ["feedback", "empty state", "toast", "alert"],
  Atoms: ["ui element", "button", "badge", "primitive"],
  Foundations: ["design tokens", "theme", "utilities", "foundation"],
};

/** What each system's product is about, so "security" or "newsletter" finds the right look. */
export const SYSTEM_TAGS = {
  loopo: ["analytics dashboard", "finance", "saas"],
  mailpulse: ["email marketing", "newsletter", "audience growth"],
  auton: ["automation", "operations", "workflows"],
  axon: ["product analytics", "data dense", "saas"],
  veriq: ["verification", "compliance", "kyc"],
  vantage: ["admin dashboard", "dark mode", "admin panel"],
  montra: ["finance", "accounting", "cash flow"],
  spendix: ["spend management", "expenses", "corporate cards"],
  abotix: ["ai security", "cybersecurity", "threat detection"],
  vigil: ["video security", "surveillance", "access control"],
  hue: ["ai evaluation", "llm evals", "ai agents"],
  nuvio: ["ai marketing", "marketing workspace", "ai assistant"],
};

/**
 * How people type a word → the words the library uses. Applied to every query word before matching, both ways
 * through the tags above. Keep entries to real equivalents: an alias that is only "related" hides better results.
 */
export const ALIASES = {
  popup: ["modal", "dialog"], "pop-up": ["modal"], lightbox: ["modal"], overlay: ["modal", "drawer"], dialogue: ["dialog"],
  graph: ["chart"], graphs: ["chart"], plot: ["chart"], viz: ["chart", "visualization"], dataviz: ["chart"], visualisation: ["visualization"],
  pie: ["donut"], doughnut: ["donut"], ring: ["donut"],
  login: ["sign", "login"], signin: ["sign", "login"], logon: ["login"], signup: ["sign", "register"], register: ["sign", "signup"], auth: ["authentication", "login"],
  dropdown: ["menu", "select"], "drop-down": ["menu"], combobox: ["select"], kebab: ["menu"],
  sidebar: ["navigation", "sidebar"], sidenav: ["sidebar"], navbar: ["navigation", "header"], nav: ["navigation"], menubar: ["navigation"],
  sheet: ["drawer"], slideover: ["drawer"], offcanvas: ["drawer"], panel: ["drawer", "card"],
  toast: ["notification", "toast"], snackbar: ["toast"], notice: ["banner", "alert"],
  datatable: ["table"], datagrid: ["table", "grid"], spreadsheet: ["table"], listing: ["list"],
  kpis: ["kpi"], metrics: ["metric"], stat: ["kpi", "stat"], statistic: ["kpi"],
  cc: ["credit", "card"], creditcard: ["credit", "card"], card: ["card"], payments: ["payment"], checkout: ["payment", "checkout"], pricing: ["plan", "pricing"],
  user: ["user", "profile", "account"], users: ["user", "team"], member: ["team"], people: ["team"],
  upload: ["upload", "dropzone"], uploader: ["upload"], attachment: ["file", "upload"],
  cmdk: ["command"], palette: ["command", "palette"], spotlight: ["command"], searchbar: ["search"],
  calender: ["calendar"], datepicker: ["date", "picker"], daterange: ["date", "range"],
  chatbot: ["chat", "chatbot"], gpt: ["ai"], llm: ["ai", "llm"], copilot: ["ai", "assistant"], bot: ["agent", "bot"],
  noti: ["notification"], notifs: ["notification"], bell: ["notification"],
  setting: ["settings"], preference: ["settings"], config: ["settings"],
  stepper: ["steps", "stepper"], wizard: ["steps", "stepper"], onboard: ["onboarding"],
  empty: ["empty"], placeholder: ["empty"], skeleton: ["loading"], spinner: ["loading"],
  btn: ["button"], cta: ["button"], chip: ["badge", "chip"], pill: ["badge", "pill"], tag: ["badge", "tag"], label: ["badge", "label"],
  toggle: ["switch", "toggle"], radio: ["radio"], textbox: ["input"], textfield: ["input"],
  analytic: ["analytics"], stats: ["kpi", "stat"], dashboard: ["dashboard", "template", "overview"],
  ecommerce: ["ecommerce", "orders"], "e-commerce": ["ecommerce"], shop: ["store", "ecommerce"], cart: ["cart", "checkout"],
  cctv: ["camera"], surveillance: ["camera", "video"], security: ["security"], cyber: ["cybersecurity"],
};

/** Words that say nothing about which component someone wants: dropped from the query before matching. */
export const STOP = new Set(
  "a an and the of for with to in on at by from my our your this that ui ux component components element elements block blocks design designs example examples react tailwind figma shadcn nextjs next js vue nice beautiful modern clean simple minimal good best cool".split(
    " ",
  ),
);
