#!/usr/bin/env node
// Minimal MCP client for agent tests: node mcp.mjs --list | --instructions | --resource <uri> | <tool> '<json args>'
const URL_ = process.env.INGOT_MCP_URL ?? "http://localhost:8788/mcp", KEY = process.env.INGOT_MCP_KEY;
const rpc = async (method, params) => {
  const r = await fetch(URL_, { method: "POST", headers: { authorization: "Bearer " + KEY, "content-type": "application/json", accept: "application/json, text/event-stream" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });
  return (await r.json()).result;
};
const [a, b] = process.argv.slice(2);
if (a === "--instructions") console.log((await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "cli", version: "1" } })).instructions);
else if (a === "--list") for (const t of (await rpc("tools/list")).tools) console.log("- " + t.name + ": " + t.description + "\n  args: " + JSON.stringify(Object.keys(t.inputSchema?.properties ?? {})));
else if (a === "--resource") console.log((await rpc("resources/read", { uri: b })).contents[0].text);
else { const r = await rpc("tools/call", { name: a, arguments: JSON.parse(b ?? "{}") }); console.log((r?.content ?? []).map((c) => c.text ?? "[" + c.type + "]").join("\n")); }
