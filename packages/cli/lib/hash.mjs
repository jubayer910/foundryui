import { createHash } from "node:crypto";

/** Hash of a component's files, the same function as apps/web/scripts/versions.mjs: contents in target order, CRLF-normalised. */
export function hashFiles(files) {
  const h = createHash("sha256");
  for (const f of [...files].sort((a, b) => (a.target < b.target ? -1 : 1))) h.update(f.content.replace(/\r\n/g, "\n")).update("\0");
  return h.digest("hex").slice(0, 16);
}

export function cmpVer(a, b) {
  const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
}
