/** Line diff (LCS) printed as a unified diff with 3 lines of context. No dependencies. */
export function unifiedDiff(a, b, { from = "yours", to = "latest", context = 3, color = true } = {}) {
  const A = a.replace(/\r\n/g, "\n").split("\n"), B = b.replace(/\r\n/g, "\n").split("\n");
  // trim the common head and tail so the table stays small
  let s = 0;
  while (s < A.length && s < B.length && A[s] === B[s]) s++;
  let e = 0;
  while (e < A.length - s && e < B.length - s && A[A.length - 1 - e] === B[B.length - 1 - e]) e++;
  const a2 = A.slice(s, A.length - e), b2 = B.slice(s, B.length - e);
  const n = a2.length, m = b2.length;
  const L = new Uint32Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i * (m + 1) + j] = a2[i] === b2[j] ? L[(i + 1) * (m + 1) + j + 1] + 1 : Math.max(L[(i + 1) * (m + 1) + j], L[i * (m + 1) + j + 1]);
  const ops = [];
  for (let k = 0; k < s; k++) ops.push([" ", A[k], k, k]);
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a2[i] === b2[j]) { ops.push([" ", a2[i], s + i, s + j]); i++; j++; }
    else if (i < n && (j === m || L[(i + 1) * (m + 1) + j] >= L[i * (m + 1) + j + 1])) { ops.push(["-", a2[i], s + i, s + j]); i++; }
    else { ops.push(["+", b2[j], s + i, s + j]); j++; }
  }
  for (let k = 0; k < e; k++) ops.push([" ", A[A.length - e + k], A.length - e + k, B.length - e + k]);
  const changed = ops.map((o, k) => (o[0] !== " " ? k : -1)).filter((k) => k > -1);
  if (!changed.length) return { text: "", added: 0, removed: 0 };
  const paint = (op, t) => (!color ? t : op === "+" ? "\x1b[32m" + t + "\x1b[0m" : op === "-" ? "\x1b[31m" + t + "\x1b[0m" : t);
  const out = [paint("-", "--- " + from), paint("+", "+++ " + to)];
  let k = 0;
  while (k < changed.length) {
    let start = Math.max(0, changed[k] - context), end = Math.min(ops.length - 1, changed[k] + context);
    while (k + 1 < changed.length && changed[k + 1] - context <= end + 1) { k++; end = Math.min(ops.length - 1, changed[k] + context); }
    const hunk = ops.slice(start, end + 1);
    const aLen = hunk.filter((o) => o[0] !== "+").length, bLen = hunk.filter((o) => o[0] !== "-").length;
    out.push((color ? "\x1b[36m" : "") + `@@ -${hunk[0][2] + 1},${aLen} +${hunk[0][3] + 1},${bLen} @@` + (color ? "\x1b[0m" : ""));
    for (const o of hunk) out.push(paint(o[0], o[0] + o[1]));
    k++;
  }
  return { text: out.join("\n"), added: ops.filter((o) => o[0] === "+").length, removed: ops.filter((o) => o[0] === "-").length };
}
