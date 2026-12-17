// Scoring copied verbatim from ../qa.mjs (lines 52-132) so the prototype scores exactly like the shipped QA.
export let PAD = 40, EXP = [40, 40];
export const setPad = (p, e) => { PAD = p; EXP = e; };
export function expectedBleed(tree) {
  let l = 0, t = 0;
  for (const e of tree.fx || []) if (e[0] === "DROP_SHADOW") { const [, ox, oy, blur, spread] = e; l = Math.max(l, blur + spread - ox); t = Math.max(t, blur + spread - oy); }
  return [Math.max(0, Math.round(l)), Math.max(0, Math.round(t))];
}
// best whole-component offset between the Figma PNG (whose bounds include glyph and shadow bleed) and the render
// mean SSIM over 8x8 blocks on luminance (structure similarity; tolerant of anti-aliasing, strict on layout)
export function ssim(a, b) {
  const W = a.width, H = a.height, L = (d, i) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
  const C1 = (0.01 * 255) ** 2, C2 = (0.03 * 255) ** 2;
  let sum = 0, n = 0;
  for (let by = 0; by + 8 <= H; by += 8) for (let bx = 0; bx + 8 <= W; bx += 8) {
    let ma = 0, mb = 0;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const i = ((by + y) * W + bx + x) * 4; ma += L(a.data, i); mb += L(b.data, i); }
    ma /= 64; mb /= 64;
    let va = 0, vb = 0, cov = 0;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const i = ((by + y) * W + bx + x) * 4; const da = L(a.data, i) - ma, db = L(b.data, i) - mb; va += da * da; vb += db * db; cov += da * db; }
    va /= 63; vb /= 63; cov /= 63;
    if (va < 1 && vb < 1 && Math.abs(ma - mb) < 1) continue; // flat identical blocks say nothing
    sum += ((2 * ma * mb + C1) * (2 * cov + C2)) / ((ma * ma + mb * mb + C1) * (va + vb + C2)); n++;
  }
  return n ? Math.round((sum / n) * 10000) / 10000 : 1;
}
export function align(ref, big) {
  // small or thin pieces (checkbox, count badge, 10px meter) have too few inner edges: an empty area matches their
  // edge map as well as the right place does. Align those on colour distance at full size instead.
  if (Math.min(ref.width, ref.height) < 24) {
    let best = [EXP[0], EXP[1]], bestErr = Infinity, bestD = Infinity;
    for (let oy = Math.max(0, EXP[1] - 16); oy <= Math.min(2 * PAD, EXP[1] + 16); oy++) for (let ox = Math.max(0, EXP[0] - 16); ox <= Math.min(2 * PAD, EXP[0] + 16); ox++) {
      if (oy + ref.height > big.height || ox + ref.width > big.width) continue;
      let e = 0;
      for (let y = 0; y < ref.height && e <= bestErr; y++) for (let x = 0; x < ref.width; x++) { const i = (y * ref.width + x) * 4, j = ((y + oy) * big.width + x + ox) * 4; e += Math.abs(ref.data[i] - big.data[j]) + Math.abs(ref.data[i + 1] - big.data[j + 1]) + Math.abs(ref.data[i + 2] - big.data[j + 2]); }
      const d = Math.abs(ox - EXP[0]) + Math.abs(oy - EXP[1]);
      if (e < bestErr || (e === bestErr && d < bestD)) { bestErr = e; bestD = d; best = [ox, oy]; }
    }
    return best;
  }
  // align on edges (text, borders, marks); soft shadows have almost none, so they can't pull the result
  const edges = (img) => {
    const { width: w, height: h, data: d } = img;
    const g = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) g[i] = d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2];
    const e = new Uint8Array(w * h);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; const m = Math.abs(g[i + 1] - g[i - 1]) + Math.abs(g[i + w] - g[i - w]); e[i] = m > 120 ? 1 : 0; }
    return e;
  };
  const half = (img) => {
    const w = Math.floor(img.width / 2), h = Math.floor(img.height / 2), d = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) {
      const i = (2 * y * img.width + 2 * x) * 4 + c;
      d[(y * w + x) * 4 + c] = (img.data[i] + img.data[i + 4] + img.data[i + img.width * 4] + img.data[i + img.width * 4 + 4]) >> 2;
    }
    return { width: w, height: h, data: d };
  };
  const cmp = (eA, wA, hA, eBig, wBig, ox, oy, step, limit) => {
    let err = 0;
    for (let y = 0; y < hA; y += step) { for (let x = 0; x < wA; x += step) err += eA[y * wA + x] !== eBig[(y + oy) * wBig + x + ox] ? 1 : 0; if (err > limit) return err; }
    return err;
  };
  // 1) every offset at half resolution
  const rH = half(ref), bH = half(big), eRH = edges(rH), eBH = edges(bH), P2 = PAD;
  let best = [PAD, PAD], bestErr = Infinity, bestD = Infinity;
  const W2 = 8; // +-16px at full size around the expected place
  const ex = Math.round(EXP[0] / 2), ey = Math.round(EXP[1] / 2);
  for (let oy = Math.max(0, ey - W2); oy <= Math.min(P2, ey + W2); oy++) for (let ox = Math.max(0, ex - W2); ox <= Math.min(P2, ex + W2); ox++) {
    if (oy + rH.height > bH.height || ox + rH.width > bH.width) continue;
    const e = cmp(eRH, rH.width, rH.height, eBH, bH.width, ox, oy, 1, bestErr);
    // ties (tiny or edgeless pieces) go to the expected place, not to the corner of the search window
    const d = Math.abs(ox - ex) + Math.abs(oy - ey);
    if (e < bestErr || (e === bestErr && d < bestD)) { bestErr = e; bestD = d; best = [ox * 2, oy * 2]; }
  }
  // 2) refine at full resolution
  const eR = edges(ref), eB = edges(big);
  const [cx, cy] = best; bestErr = Infinity; bestD = Infinity;
  for (let oy = Math.max(0, cy - 2); oy <= Math.min(2 * PAD, cy + 2); oy++) for (let ox = Math.max(0, cx - 2); ox <= Math.min(2 * PAD, cx + 2); ox++) {
    const e = cmp(eR, ref.width, ref.height, eB, big.width, ox, oy, 1, bestErr);
    const d = Math.abs(ox - cx) + Math.abs(oy - cy);
    if (e < bestErr || (e === bestErr && d < bestD)) { bestErr = e; bestD = d; best = [ox, oy]; }
  }
  // 3) settle on colour within +-10px: repeated rows (drag handles, checkboxes) can make the edge map agree at a wrong
  // offset. Sampled every 2nd pixel; the same step runs for the shipped and the clean render.
  const colErr = (ox, oy, limit) => {
    let e = 0;
    for (let y = 0; y < ref.height; y += 2) { for (let x = 0; x < ref.width; x += 2) { const i = (y * ref.width + x) * 4, j = ((y + oy) * big.width + x + ox) * 4; e += Math.abs(ref.data[i] - big.data[j]) + Math.abs(ref.data[i + 1] - big.data[j + 1]) + Math.abs(ref.data[i + 2] - big.data[j + 2]); } if (e > limit) return e; }
    return e;
  };
  if (process.env.NOSETTLE === "1") return best;
  const [ex2, ey2] = best; let cErr = colErr(ex2, ey2, Infinity);
  for (let oy = Math.max(0, ey2 - 10); oy <= ey2 + 10; oy++) for (let ox = Math.max(0, ex2 - 10); ox <= ex2 + 10; ox++) {
    if (oy + ref.height > big.height || ox + ref.width > big.width || (ox === ex2 && oy === ey2)) continue;
    const e = colErr(ox, oy, cErr * 0.97); // only a clearly better place moves it
    if (e < cErr * 0.97) { cErr = e; best = [ox, oy]; }
  }
  return best;
}
