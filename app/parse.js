// BunnyMuffins page parser (browser version of parse_bunny.py).
// Input: WordPress REST JSON for the meta post, augments page, openers page,
// and the champion code table. Output: the same data shape as data.json.
(function (root) {
  const CODE_RE = /^02[0-9a-f]{30}TFTSet\d+$/i;
  const LABELS = [["leveling pattern", "leveling"], ["conditions", "conditions"], ["how to play", "how_to_play"], ["items", "items"], ["augments", "augments"]];
  const clean = s => String(s || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  const txt = el => { const w = el.ownerDocument.createTreeWalker(el, 4); const parts = []; let n; while ((n = w.nextNode())) parts.push(n.nodeValue); return clean(parts.join(" ")); };
  const decodeEntities = s => { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; };

  function tierFromHeading(text) {
    const low = text.toLowerCase();
    if (!low.includes("tier") || low.includes("tier list")) return "";
    if (low.startsWith("special")) return "Special";
    const f = text.trim().charAt(0).toUpperCase();
    return "SABCD".includes(f) && f ? f : "";
  }
  function unitCodes(lookup) {
    const out = {};
    for (const u of lookup.units || []) {
      const code = String(u.code || "").trim().toLowerCase();
      if (code) out[code] = { name: u.name || u.apiName || "", cost: u.cost || 0 };
    }
    return out;
  }
  function decode(code, codes) {
    const low = String(code).trim().toLowerCase();
    if (low.length < 32 || !low.startsWith("02")) return [];
    const out = [];
    for (let i = 2; i < 32; i += 3) { const s = low.slice(i, i + 3); if (s !== "000" && codes[s]) out.push({ ...codes[s] }); }
    return out;
  }
  function ownText(li) {
    let s = "";
    for (const c of li.childNodes) { if (c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)) continue; s += " " + (c.nodeType === 1 ? txt(c) : c.nodeValue); }
    return clean(s);
  }
  function listItems(el, depth = 0) {
    const out = [];
    for (const li of [...el.children].filter(c => c.tagName === "LI")) {
      const t = ownText(li);
      if (t) out.push((depth ? "– " : "") + t);
      for (const sub of [...li.children].filter(c => /^(UL|OL)$/.test(c.tagName))) out.push(...listItems(sub, depth + 1));
    }
    if (!out.length && !depth) { const t = txt(el); if (t) out.push(t); }
    return out;
  }
  function levelingLines(details) {
    const lines = []; let label = "";
    for (const ch of details.children) {
      const n = ch.tagName;
      if (n === "SUMMARY") { const t = txt(ch); if (t) lines.push(t); }
      else if (n === "P") {
        const kids = [...ch.children]; const t = txt(ch);
        if (kids.length === 1 && kids[0].tagName === "STRONG" && txt(kids[0]) === t) label = t; else if (t) lines.push(t);
      } else if (n === "FIGURE" || n === "TABLE") {
        const rows = [...ch.querySelectorAll("tr")].map(tr => [...tr.querySelectorAll("td,th")].map(txt));
        if (rows.length >= 2) {
          const pairs = rows[0].map((r, i) => [r, rows[1][i]]).slice(1).filter(p => p[1] !== undefined).map(([r, l]) => `${r} → lvl ${l}`).join(", ");
          lines.push(label ? `${label}: ${pairs}` : pairs);
        }
      } else { const t = txt(ch); if (t) lines.push(t); }
    }
    return lines;
  }
  function sectionLabel(text) {
    const low = text.toLowerCase();
    for (const [label, key] of LABELS) if (low.startsWith(label)) return [key, text.slice(label.length).replace(/^[:\s]+/, "").trim()];
    return [null, null];
  }
  function carriesFrom(items) {
    const out = [];
    for (const line of items) {
      if (line.startsWith("– ")) continue;
      const m = line.match(/^([^:]{2,40}?)\s*:\s*(.+)$/); if (!m) continue;
      const unit = m[1].trim(), rest = m[2].trim();
      if (/^(bis|general|conditional|note|notes|optional|alternatives)$/i.test(unit)) continue;
      const parts = rest.split(/,|\/|\bor\b/).map(p => p.trim().replace(/^[ .]+|[ .]+$/g, "")).filter(p => p && !/^(leftover|any|generic)\b/i.test(p));
      if (parts.length) out.push({ unit, items: parts });
    }
    return out;
  }
  function variantNames(label, n) {
    const words = clean(label).split(" ").filter(Boolean);
    if (n === 1) return [label || "Standard"];
    if (words.length === n) return words;
    if (words[0] && words[0].toLowerCase() === "standard" && n === 2) return ["Standard", words.slice(1).join(" ")];
    return Array.from({ length: n }, (_, i) => "#" + (i + 1));
  }
  function parseMeta(html, codes) {
    const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html");
    doc.querySelectorAll("style,script").forEach(x => x.remove());
    const comps = []; let tier = "";
    for (const h of doc.querySelectorAll("h2,h3")) {
      const title = txt(h);
      if (h.tagName === "H2") { tier = tierFromHeading(title); continue; }
      if (!tier) continue;
      const c = { tier, name: title, style: "", codes: [], images: [], variant_label: "", leveling: [], conditions: [], how_to_play: [], items: [], augments: [], notes: [] };
      let section = null;
      for (let sib = h.nextElementSibling; sib && !/^H[123]$/.test(sib.tagName); sib = sib.nextElementSibling) {
        sib.querySelectorAll("img").forEach(i => c.images.push(i.getAttribute("src")));
        if (sib.tagName === "IMG") c.images.push(sib.getAttribute("src"));
        const copies = [...(sib.hasAttribute("data-copy") ? [sib] : []), ...sib.querySelectorAll("[data-copy]")];
        for (const cp of copies) { const code = cp.getAttribute("data-copy") || ""; if (CODE_RE.test(code) && !c.codes.includes(code)) c.codes.push(code); }
        if (copies.length) {
          const cl = sib.cloneNode(true); cl.querySelectorAll("[data-copy]").forEach(x => x.remove());
          if (!c.variant_label) c.variant_label = clean(txt(cl).replace(/Copy Team Code|Click to copy/g, " "));
          continue;
        }
        const n = sib.tagName;
        if (n === "P") {
          const t = txt(sib); if (!t) continue;
          const [key, rest] = sectionLabel(t);
          if (key) { section = key; if (key === "how_to_play" && rest) c.style = rest; else if (rest) c[key].push(rest); }
          else c.notes.push(t);
        } else if (n === "DETAILS") c[section || "leveling"].push(...levelingLines(sib));
        else if (n === "UL" || n === "OL") c[section || "notes"].push(...listItems(sib));
        else if (n === "FIGURE" || n === "IMG") continue;
        else { const t = txt(sib); if (t && section) c[section].push(t); }
      }
      if (!c.codes.length && !c.items.length && !c.leveling.length) continue;
      c.units = c.codes.length ? decode(c.codes[0], codes) : [];
      c.carries = carriesFrom(c.items);
      c.rank = comps.length + 1;
      c.id = c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "comp-" + c.rank;
      comps.push(c);
    }
    const styles = new Set(comps.map(c => c.style));
    if (styles.size === 1) comps.forEach(c => c.style = "");
    return comps;
  }
  function parseAugments(html) {
    const doc = new DOMParser().parseFromString(html, "text/html"); const out = [];
    for (const table of doc.querySelectorAll("table")) {
      const rows = [...table.querySelectorAll("tr")]; if (!rows.length) continue;
      const head = [...rows[0].querySelectorAll("td,th")].map(c => txt(c).toLowerCase());
      if (!head.join(" ").includes("augment")) continue;
      const col = k => head.findIndex(h => h.includes(k));
      for (const tr of rows.slice(1)) {
        const cells = [...tr.querySelectorAll("td,th")].map(txt); if (!cells[0]) continue;
        const g = k => { const i = col(k); return i >= 0 ? cells[i] || "" : ""; };
        out.push({ name: cells[0], appears: g("appear"), learn: g("learn"), guide: g("guide") });
      }
    }
    return out;
  }
  function parseSections(html, maxChars = 20000, per = 3500) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("style,script").forEach(x => x.remove());
    const secs = []; let cur = null;
    for (const el of doc.querySelectorAll("h2,h3,h4,h5,p,li")) {
      if (/^H/.test(el.tagName)) { cur = { title: txt(el), text: [] }; secs.push(cur); continue; }
      if (!cur || /^table of contents/i.test(cur.title)) continue;
      const t = el.tagName === "LI" ? ownText(el) : txt(el); if (t) cur.text.push(t);
    }
    const out = []; let total = 0;
    for (const s of secs) { let body = s.text.join(" | ").slice(0, per); if (!body) continue; if (total + body.length > maxChars) body = body.slice(0, Math.max(0, maxChars - total)); if (!body) break; total += body.length; out.push({ title: s.title, text: body }); }
    return out;
  }
  // Comp names in guides ("Beach Pop Flex", "Renata Reroll") -> ids of the tier-list comps
  const STOP = new Set(["reroll", "flex", "fast", "max", "cap", "the", "and", "comp", "comps", "variant", "line", "lines"]);
  const toks = s => clean(s).toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9]+/).filter(w => w && !STOP.has(w));
  function compMatcher(comps) {
    const idx = comps.map(c => ({ id: c.id, name: toks(c.name), extra: new Set([...(c.boards || []).flatMap(b => toks(b.name)), ...c.units.flatMap(u => toks(u.name))]) }));
    return name => {
      const t = toks(name); if (!t.length) return null;
      const exact = comps.find(c => toks(c.name).join(" ") === t.join(" ")); if (exact) return exact.id;
      let best = null, bs = 0, tie = false;
      for (const c of idx) {
        const s = t.filter(w => c.name.includes(w)).length * 2 + t.filter(w => !c.name.includes(w) && c.extra.has(w)).length;
        if (s > bs) { bs = s; best = c.id; tie = false; } else if (s === bs && s > 0) tie = true;
      }
      return bs >= 2 && !tie ? best : null;
    };
  }
  // comps named after "Comps to play" — links to bunnymuffins.lol/meta/#<id> give the id directly
  function compsAfter(el, match, ids) {
    const html = el.innerHTML, m = html.search(/comps to play\s*:?/i);
    const part = m >= 0 ? html.slice(m).replace(/^comps to play\s*:?/i, "") : html;
    const box = el.ownerDocument.createElement("div"); box.innerHTML = part;
    const links = {};
    for (const a of box.querySelectorAll("a[href*='#']")) { const id = (a.getAttribute("href").split("#")[1] || "").trim(); if (ids.has(id)) links[clean(txt(a)).toLowerCase()] = id; }
    return clean(txt(box)).split(/,|\bor\b/).map(x => clean(x).replace(/[.;]+$/, "")).filter(x => x && x.length < 50)
      .map(name => ({ name, id: links[name.toLowerCase()] || match(name) }));
  }
  function linkIds(el, ids) { return [...el.querySelectorAll("a[href*='#']")].map(a => (a.getAttribute("href").split("#")[1] || "").trim()).filter(id => ids.has(id)); }
  function parseOpeners(html, comps) {
    const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html");
    doc.querySelectorAll("style,script").forEach(x => x.remove());
    const match = compMatcher(comps), ids = new Set(comps.map(c => c.id));
    const out = { broken: [], augment_tips: [], boards: [], holds: [] };
    const heads = [...doc.querySelectorAll("h2,h3,h4,h5")];
    const broken = heads.find(h => /broken openers/i.test(txt(h)));
    if (broken) {
      let firstUl = true, lastTip = "";
      for (let n = broken.nextElementSibling; n && n.tagName !== "H2"; n = n.nextElementSibling) {
        if (n.tagName === "UL" || n.tagName === "OL") {
          const lis = [...n.children].filter(c => c.tagName === "LI");
          if (firstUl) {
            firstUl = false;
            for (const li of lis) {
              const label = ownText(li).replace(/[\s:]+$/, ""), lines = [];
              for (const sub of li.querySelectorAll("li")) {
                const text = ownText(sub); if (!text) continue;
                const linked = linkIds(sub, ids)[0];
                const arrow = text.match(/->\s*(.+)$/);
                const id = linked || (arrow ? match(arrow[1].split(",")[0]) : /hard force|reroll check/i.test(label) ? match(text) : null);
                lines.push({ text, id: id || null });
              }
              out.broken.push({ label, lines });
            }
            continue;
          }
          for (const li of lis) {
            let head = ownText(li), name = head, text = "";
            const colon = head.match(/^(.{2,60}?)\s*:\s*(.*)$/);
            if (colon) { name = colon[1]; text = colon[2]; }
            else if (head.length > 60) { const a = li.querySelector("a"); name = a ? txt(a) : head.split(/\s+/).slice(0, 4).join(" "); text = head.startsWith(name) ? head.slice(name.length) : head; }
            const subs = [...li.querySelectorAll("li")].map(ownText).filter(Boolean);
            text = clean([text, ...subs].join(" "));
            if (name || text) { out.augment_tips.push({ name: clean(name), text, comp_ids: [...new Set(linkIds(li, ids))] }); lastTip = clean(name); }
          }
        } else {
          for (const img of n.querySelectorAll("img")) out.holds.push({ title: lastTip || "Hold priority", image: img.getAttribute("src"), text: "", tiers: null });
        }
      }
    }
    for (const h of heads) {
      if (!/^(flex|generic ad|generic ap)$/i.test(txt(h))) continue;
      const group = txt(h); let cur = null, wantComps = false;
      const add = list => { for (const c of list) if (!cur.comps.some(x => x.name === c.name)) cur.comps.push(c); };
      for (let n = h.nextElementSibling; n && !/^H[23]$/.test(n.tagName); n = n.nextElementSibling) {
        const img = n.tagName === "IMG" ? n : n.querySelector && n.querySelector("img");
        const t = txt(n);
        if (img) {
          if (cur && !cur.image) { cur.image = img.getAttribute("src"); continue; }
          cur = { group, name: "", image: img.getAttribute("src"), desc: "", comps: [], cells: [] }; out.boards.push(cur); continue;
        }
        if (!t) continue;
        const next = n.nextElementSibling;
        const nextImg = next && (next.tagName === "IMG" || (next.querySelector && next.querySelector("img")));
        if (nextImg && t.length <= 60 && !/comps to play/i.test(t)) { cur = { group, name: t, image: "", desc: "", comps: [], cells: [] }; out.boards.push(cur); wantComps = false; continue; }
        if (!cur) continue;
        if (wantComps) { add(compsAfter(n, match, ids)); wantComps = false; continue; }
        const at = t.search(/comps to play/i);
        if (at >= 0) {
          if (at > 0) cur.desc = clean(cur.desc + " " + t.slice(0, at));
          const list = compsAfter(n, match, ids);
          if (list.length) add(list); else wantComps = true;
          continue;
        }
        cur.desc = clean(cur.desc + " " + t);
      }
    }
    // hold-priority images under headings such as "1 Costs" (skip item tier lists and team-builder boards)
    for (const img of doc.querySelectorAll("img")) {
      const src = img.getAttribute("src") || "";
      if (/team-builder/i.test(src) || out.holds.some(x => x.image === src)) continue;
      let h = img.closest("figure,div,p") || img, title = "";
      for (let n = h; n; n = n.previousElementSibling) if (/^H[2-5]$/.test(n.tagName)) { title = txt(n); break; }
      if (!title || /items?/i.test(title)) continue;
      let text = ""; for (let n = h.nextElementSibling; n && n.tagName === "P"; n = n.nextElementSibling) text += " " + txt(n);
      out.holds.push({ title, image: src, text: clean(text), tiers: null });
    }
    return out;
  }
  const first = d => Array.isArray(d) ? d[0] : d;
  const post = d => { const p = first(d); return { html: p.content.rendered, title: decodeEntities(clean(p.title && p.title.rendered)), updated: p.modified || "", link: p.link || "" }; };

  // previousData: the data currently in use, so known board positions are kept by image URL.
  function build({ meta, augments, openers, lookup }, previousData) {
    const m = post(meta), a = post(augments), o = openers ? post(openers) : null;
    const codes = unitCodes(lookup);
    const comps = parseMeta(m.html, codes);
    if (comps.length < 5) throw new Error(`Only ${comps.length} comps found - the BunnyMuffins page layout may have changed`);
    const known = {};
    for (const c of (previousData && previousData.comps) || []) for (const b of c.boards || []) if (b.image) known[b.image] = b.cells;
    const pending = [];
    for (const c of comps) {
      const names = variantNames(c.variant_label, c.images.length || 1);
      c.boards = c.images.map((src, i) => {
        const cells = known[src] || null;
        if (!cells) pending.push({ comp: c.id, variant: i, image: src, candidates: (c.codes[i] ? decode(c.codes[i], codes) : c.units).map(u => u.name) });
        return { name: names[i] || "#" + (i + 1), image: src, cells: cells || [] };
      });
      delete c.images; delete c.variant_label;
    }
    const champs = new Map();
    for (const v of Object.values(codes)) if (v.name) champs.set(v.name, v.cost);
    const data = {
      generated: new Date().toISOString(),
      meta: { title: m.title, updated: m.updated, link: m.link },
      augments_page: { title: a.title, updated: a.updated, link: a.link },
      comps, augments: parseAugments(a.html),
      champions: [...champs].map(([name, cost]) => ({ name, cost })).sort((x, y) => x.cost - y.cost || x.name.localeCompare(y.name)),
    };
    if (o) {
      data.openers_page = { title: o.title, updated: o.updated, link: o.link };
      data.openers = parseSections(o.html, 40000, 8000);
      const op = parseOpeners(o.html, comps);
      const prevOp = (previousData && previousData.opener) || {};
      const knownCells = {}, knownTiers = {};
      for (const b of prevOp.boards || []) if (b.image && b.cells && b.cells.length) knownCells[b.image] = b.cells;
      for (const h of prevOp.holds || []) if (h.image && h.tiers) knownTiers[h.image] = h.tiers;
      const names = Object.values(codes).map(v => v.name);
      op.boards.forEach((b, i) => {
        b.cells = knownCells[b.image] || [];
        if (!b.cells.length && b.image) pending.push({ kind: "opener", index: i, image: b.image, candidates: names });
      });
      op.holds.forEach((h, i) => {
        h.tiers = knownTiers[h.image] || null;
        if (!h.tiers && h.image) pending.push({ kind: "hold", index: i, image: h.image, title: h.title, candidates: names });
      });
      data.opener = op;
    }
    if (!data.items && previousData && previousData.items) data.items = previousData.items;
    if (!data.metatft && previousData && previousData.metatft) data.metatft = previousData.metatft;
    return { data, pending };
  }
  root.BunnyParse = { build, decode, unitCodes, parseOpeners, compMatcher };
})(window);
