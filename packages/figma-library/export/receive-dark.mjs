// Loopback receiver for the DARK preview export (separate from receive.mjs, never touches light data).
//   node receive-dark.mjs [port=9227]   (the Desktop Bridge may only fetch localhost:9223-9232)
// GET  /tool/<name>.js                  -> {code} for new Function() inside the bridge (serialize.js, dark-pairs.js)
// GET  /pairs?system=<s>                -> data-dark/<s>/pairs.json
// POST /node|/png|/img|/pairs|/vars?system=<s>[&id=|&hash=] -> data-dark/<s>/...
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
const PORT = Number(process.argv[2] || 9227);
const SYS = /^(loopo|auton|mailpulse|axon|veriq|vantage|montra|spendix|abotix|vigil|hue|nuvio)$/;
const ROOT = new URL("./data-dark/", import.meta.url).pathname;
let nodes = 0, pngs = 0;
const server = createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Access-Control-Allow-Private-Network", "true");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  const u = new URL(req.url, "http://x");
  if (req.method === "GET" && /^\/tool\/[a-z-]+\.js$/.test(u.pathname)) {
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ code: await readFile(new URL("./" + u.pathname.slice(6), import.meta.url), "utf8") }));
  }
  const sys = u.searchParams.get("system") || "";
  // GET /pairs?system=<s> -> the saved main->dark instance pairs, so batches can be driven by offset
  if (req.method === "GET" && u.pathname === "/pairs" && SYS.test(sys)) {
    res.setHeader("Content-Type", "application/json");
    return res.end(await readFile(join(ROOT, sys, "pairs.json")).catch(() => "[]"));
  }
  if (req.method !== "POST" || !SYS.test(sys)) return res.writeHead(400).end();
  let body = ""; for await (const ch of req) body += ch;
  try {
    const dir = join(ROOT, sys);
    await mkdir(dir, { recursive: true });
    const id = (u.searchParams.get("id") || "").replace(/[^0-9-]/g, "");
    if (u.pathname === "/node" && id) { JSON.parse(body); await writeFile(join(dir, id + ".json"), body); nodes++; }
    else if (u.pathname === "/png" && id) { await writeFile(join(dir, id + ".png"), Buffer.from(body, "base64")); pngs++; }
    else if (u.pathname === "/img") {
      const h = (u.searchParams.get("hash") || "").replace(/[^0-9a-f]/g, "");
      if (!h) return res.writeHead(400).end();
      await mkdir(join(dir, "img"), { recursive: true });
      await writeFile(join(dir, "img", h + ".bin"), Buffer.from(body, "base64"));
    } else if (u.pathname === "/pairs" || u.pathname === "/vars") { JSON.parse(body); await writeFile(join(dir, u.pathname.slice(1) + ".json"), body); }
    else return res.writeHead(404).end();
    if ((nodes + pngs) % 50 === 0) console.log("nodes", nodes, "pngs", pngs);
    return res.end("ok");
  } catch (e) { console.log("error", String(e).slice(0, 120)); return res.writeHead(500).end(); }
});
server.listen(PORT, "127.0.0.1", () => console.log("dark receiver on 127.0.0.1:" + PORT));
