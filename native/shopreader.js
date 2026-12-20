// Reads the 5 shop slots from the TFT window with local OCR (tesseract, no AI, nothing leaves the PC)
// and works out which units were bought (a unit disappears from an otherwise unchanged shop).
const path = require("path");
const fs = require("fs");

const norm = (s) => String(s || "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]/g, "");

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// words: [{text,x0,x1,y0,y1}] ; names: [{n,k}] -> [{name,x,y,score}]
function matchNames(words, names, width) {
  const ws = words.filter((w) => norm(w.text).length >= 1).sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
  const lines = [];
  for (const w of ws) {
    const h = Math.max(8, w.y1 - w.y0);
    const L = lines.find((l) => Math.abs(l.y - w.y0) < h * 0.6);
    if (L) L.words.push(w); else lines.push({ y: w.y0, words: [w] });
  }
  const cands = [];
  for (const L of lines) {
    L.words.sort((a, b) => a.x0 - b.x0);
    for (let i = 0; i < L.words.length; i++) {
      let txt = "";
      for (let j = i; j < Math.min(L.words.length, i + 3); j++) {
        if (j > i && L.words[j].x0 - L.words[j - 1].x1 > width * 0.02) break;
        txt += L.words[j].text;
        const k = norm(txt); if (k.length < 3) continue;
        let best = null;
        for (const nm of names) {
          if (Math.abs(nm.k.length - k.length) > 2) continue;
          const d = lev(k, nm.k); const score = 1 - d / Math.max(k.length, nm.k.length);
          if (score >= (k.length <= 4 ? 0.99 : 0.8) && (!best || score > best.score)) best = { name: nm.n, score };
        }
        if (best) cands.push({ ...best, i, j, line: L, x: (L.words[i].x0 + L.words[j].x1) / 2, y: L.y });
      }
    }
  }
  cands.sort((a, b) => b.score - a.score || (b.j - b.i) - (a.j - a.i));
  const used = new Set(), out = [];
  for (const c of cands) {
    let ok = true; for (let t = c.i; t <= c.j; t++) if (used.has(c.line.words[t])) ok = false;
    if (!ok) continue; for (let t = c.i; t <= c.j; t++) used.add(c.line.words[t]);
    out.push({ name: c.name, x: c.x, y: c.y, score: c.score });
  }
  if (!out.length) return out;
  // the shop names sit on one row: keep the row with the most matches
  const rows = [];
  for (const m of out) { const r = rows.find((r) => Math.abs(r.y - m.y) < 14); if (r) r.items.push(m); else rows.push({ y: m.y, items: [m] }); }
  rows.sort((a, b) => b.items.length - a.items.length || b.y - a.y);
  return rows[0].items.sort((a, b) => a.x - b.x);
}

function multisetMinus(a, b) { const r = a.slice(); for (const x of b) { const i = r.indexOf(x); if (i < 0) return null; r.splice(i, 1); } return r; }

class ShopReader {
  constructor({ dataDir, langPath, onShop, onStatus }) {
    this.dataDir = dataDir; this.langPath = langPath; this.onShop = onShop; this.onStatus = onStatus;
    this.names = []; this.worker = null; this.busy = false; this.queued = null;
    this.lastRead = null; this.stable = null; this.centers = null; this.debug = { words: [], matches: [] };
  }
  setNames(list) { this.names = (list || []).map((n) => ({ n, k: norm(n) })).filter((x) => x.k.length >= 3); }
  async ensureWorker() {
    if (this.worker) return this.worker;
    const { createWorker } = require("tesseract.js");
    // tesseract.js treats Electron like a browser and would try to fetch the language file; give it a ready
    // uncompressed copy in its cache folder instead, so it is read from disk
    const cached = path.join(this.dataDir, "eng.traineddata");
    if (!fs.existsSync(cached)) fs.writeFileSync(cached, require("zlib").gunzipSync(fs.readFileSync(path.join(this.langPath, "eng.traineddata.gz"))));
    this.worker = await createWorker("eng", 1, { langPath: this.langPath, gzip: true, cachePath: this.dataDir, cacheMethod: "readOnly" });
    await this.worker.setParameters({ tessedit_pageseg_mode: "11" });
    return this.worker;
  }
  reset() { this.lastRead = null; this.stable = null; }
  async frame(png, meta, forceNext) {
    if (this.busy) { this.queued = [png, meta, forceNext]; return; }
    this.busy = true;
    try {
      if (meta && meta.mean < 4) { this.onStatus("black"); return; }
      const w = await this.ensureWorker();
      const r = await w.recognize(Buffer.from(png), {}, { blocks: true });
      const words = [];
      for (const b of r.data.blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) for (const wd of l.words || [])
        if (wd.confidence > 30) words.push({ text: wd.text, x0: wd.bbox.x0, x1: wd.bbox.x1, y0: wd.bbox.y0, y1: wd.bbox.y1 });
      const found = matchNames(words, this.names, meta.w);
      this.debug = { words: words.map((x) => x.text).slice(0, 60), matches: found.map((m) => m.name), at: Date.now() };
      try { fs.writeFileSync(path.join(this.dataDir, "shop-last.png"), Buffer.from(png)); } catch {}
      // slot positions: learn them from a full shop of 5
      if (found.length === 5) this.centers = found.map((m) => m.x / meta.w);
      let slots;
      if (this.centers) {
        slots = [null, null, null, null, null];
        for (const m of found) { let bi = 0, bd = 9; this.centers.forEach((c, i) => { const d = Math.abs(c - m.x / meta.w); if (d < bd) { bd = d; bi = i; } }); if (bd < 0.06 && !slots[bi]) slots[bi] = m.name; }
      } else slots = found.map((m) => m.name);
      const names = slots.filter(Boolean);
      const key = slots.map((s) => s || "-").join("|");
      this.onStatus("capturing");
      // a reading counts once two reads in a row agree (OCR can miss a name in one frame)
      if (this.lastRead === key) {
        if (this.stable !== key) {
          let bought = [];
          if (this.stable !== null) {
            const prev = this.stable.split("|").filter((s) => s !== "-");
            const left = multisetMinus(prev, names);
            if (left && left.length >= 1 && left.length <= 3 && names.length >= 1) {
              // same slots kept their units: only then it was a purchase, not a reroll
              const ps = this.stable.split("|"); let sameSlots = true;
              if (this.centers) for (let i = 0; i < 5; i++) if (slots[i] && ps[i] !== slots[i]) sameSlots = false;
              if (sameSlots) bought = left;
            }
          }
          this.stable = key;
          this.onShop({ shop: slots, bought });
        }
        return;
      }
      this.lastRead = key;
      return "confirm";
    } catch (e) {
      this.onStatus("error", String((e && e.message) || e));
    } finally {
      this.busy = false;
      if (this.queued) { const q = this.queued; this.queued = null; this.frame(...q); }
    }
  }
  async stop() { if (this.worker) { try { await this.worker.terminate(); } catch {} this.worker = null; } }
}

module.exports = { ShopReader, matchNames, norm };
