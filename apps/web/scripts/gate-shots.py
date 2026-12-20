"""Pick and trim the component cards for the Get Pro popup wall (owner 2026-12-20).

Library thumbnails hold the component's own card with uneven white margin and a 1px border around it. For the wall
we cut each one to the inside of its border, so every widget shows as one clean card (no stroke, even padding: the
component's own). Writes public/gate/<slug>.webp and lib/gate-shots.json. Run: python3 scripts/gate-shots.py
"""
import json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = json.load(open(os.path.join(ROOT, "lib/figma-items.json")))
items = items.get("items", items) if isinstance(items, dict) else items
coded = {**json.load(open(os.path.join(ROOT, "lib/figma-code.json"))), **json.load(open(os.path.join(ROOT, "lib/template-code.json")))}
CATS = ["Charts", "Cards and panels", "KPI and stats", "Tables and lists", "Modals", "Forms", "Popovers", "Menus", "Feedback"]
# charts first (owner 2026-12-20: "chart gulo o add kor"), one per system, then the other kinds
QUOTA = {"Charts": 7}
LIMIT = 18
# the library files some forms and menus under Charts; a real chart names what it plots
import re
CHART = re.compile(r"chart|trend|revenue|growth|bars?\b|sources|funnel|retention|cohort|traffic|sales|spend|usage|volume|conversion|performance|activity|breakdown|mrr|income|earnings|balance|visitors|signups|forecast", re.I)
NOT_CHART = re.compile(r"modal|menu|popover|dialog|picker|form|notification|toast|drawer|lookup|policy|confirm", re.I)
for f in items:
    if f["category"] == "Charts" and (not CHART.search(f["name"]) or NOT_CHART.search(f["name"])): f["category"] = "_"
order = sorted(items, key=lambda f: f["category"] != "Charts")
out, seen, per = [], set(), {}
for f in order:
    if len(out) >= LIMIT: break
    if f["category"] not in CATS or f["system"] == "vantage" or f["slug"] not in coded: continue
    if f["category"] == "Charts" and per.get("Charts", 0) >= QUOTA["Charts"]: continue
    if f["category"] != "Charts" and sum(1 for o in out if o["cat"] != "Charts") >= LIMIT - QUOTA["Charts"]: continue
    if not (380 <= f["w"] <= 720 and 220 <= f["h"] <= 480): continue  # narrow ones would show zoomed-in text on the wall
    chart = f["category"] == "Charts"
    key = f["system"] + f["category"] + (str(sum(1 for o in out if o["cat"] == "Charts" and o["src"].split("/")[2].startswith(f["system"]))) if chart else "")
    if chart and key.endswith("2"): continue  # at most two charts per system
    base = f["name"].split(",")[0].strip().lower()
    if key in seen or base in seen: continue
    src = os.path.join(ROOT, "public", f["thumb"].lstrip("/"))
    if not os.path.exists(src): continue
    im = Image.open(src).convert("RGB")
    g = im.convert("L").point(lambda v: 255 if v < 238 else 0)
    box = g.getbbox()
    if not box: continue
    l, t, r, b = box
    # and the edge found must be the card's own border: a line across most of the top and down most of the left side
    px = g.load()
    def line(xs, ys):
        pts = [(x, y) for x in xs for y in ys]
        return sum(1 for p in pts if px[p]) / len(pts)
    span_x, span_y = range(l + 12, r - 12), range(t + 12, b - 12)
    top = max(line(span_x, [y]) for y in range(t, t + 3))
    left = max(line([x], span_y) for x in range(l, l + 3))
    bottom = max(line(span_x, [y]) for y in range(b - 3, b))
    right = max(line([x], span_y) for x in range(r - 3, r))
    bordered = sorted((top, left, bottom, right))[1] >= 0.85  # three sides drawn (the fourth may be anti-aliased away)
    if bordered:
        inset = max(3, round(im.width / f["w"] * 2))
        l, t, r, b = l + inset, t + inset, r - inset, b - inset
        if r - l < im.width * 0.6 or b - t < im.height * 0.5: continue  # trim found something odd; skip it
        crop = im.crop((l, t, r, b))
    elif chart:
        # a bare chart: give it the same even white padding on every side so it reads as one clean card
        body = im.crop((l, t, r, b))
        if body.width < im.width * 0.7: continue
        pad = round(body.width * 0.06)
        crop = Image.new("RGB", (body.width + pad * 2, body.height + pad * 2), (255, 255, 255))
        crop.paste(body, (pad, pad))
    else:
        continue
    seen.add(key); seen.add(base)
    per[f["category"]] = per.get(f["category"], 0) + 1
    name = f["slug"] + ".webp"
    crop.save(os.path.join(ROOT, "public/gate", name), "WEBP", quality=88)
    out.append({"src": "/gate/" + name, "name": f["name"], "w": crop.width, "h": crop.height, "cat": f["category"]})
# mix charts and the rest so every column of the wall shows both
ch, rest = [o for o in out if o["cat"] == "Charts"], [o for o in out if o["cat"] != "Charts"]
out = [x for pair in zip(rest, ch + [None] * len(rest)) for x in pair if x] + rest[len(rest):]
json.dump(out, open(os.path.join(ROOT, "lib/gate-shots.json"), "w"), indent=1)
print(len(out), "cards")
