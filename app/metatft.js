// MetaTFT data for TFT Bunny Coach: early-game boards by stage (stage 2 -> 3 -> 4 -> 5) with
// transition shares, units added at each step, item holders, and final comp statistics.
// Sources: api.metatft.com/tft-early-comps (comps_overview, comps_full), api-hc.metatft.com
// (comps_data, comps_stats) and data.metatft.com lookups. window.MetaParse = {reduceFull, build}.
(function (root) {
  const r3 = x => Math.round((+x || 0) * 1000) / 1000;
  const agg = st => Object.values(st || {}).reduce((a, s) => ({
    n: a.n + (s.matchup_count || 0), w: a.w + (s.matchup_winrate || 0) * (s.matchup_count || 0),
    pc: a.pc + (s.final_place_count || 0), p: a.p + (s.final_place_avg || 0) * (s.final_place_count || 0)
  }), { n: 0, w: 0, pc: 0, p: 0 });

  // One comps_full answer -> the small part the app uses (runs on 182 boards, keep it cheap)
  function reduceFull(f) {
    const core = new Set(String(f.name || "").split(","));
    const total = (f.stats && f.stats.matchup_count) || 1;
    const units = Object.entries(f.units || {}).map(([api, st]) => {
      const a = agg(st);
      return { api, n: a.n, wr: a.n ? a.w / a.n : 0, place: a.pc ? a.p / a.pc : 0, s2: ((st["2-star"] || {}).matchup_count || 0) / (a.n || 1), s3: ((st["3-star"] || {}).matchup_count || 0) / (a.n || 1) };
    });
    const adds = units.filter(u => !core.has(u.api) && u.n / total >= 0.03).sort((a, b) => b.n - a.n).slice(0, 8)
      .map(u => ({ api: u.api, share: r3(u.n / total), wr: r3(u.wr), place: r3(u.place) }));
    const stars = {};
    for (const u of units) if (core.has(u.api)) stars[u.api] = u.s3 > 0.4 ? 3 : u.s2 > 0.45 ? 2 : 1;
    const per = {};
    for (const [item, v] of Object.entries(f.items || {})) {
      if (/Component_|Spatula|FryingPan/i.test(item)) continue;
      for (const [u, s] of Object.entries(v.units || {})) (per[u] = per[u] || []).push({ item, n: s.matchup_count || 0 });
    }
    const keep = new Set([...core, ...adds.map(a => a.api)]);
    const items = {};
    for (const [u, l] of Object.entries(per)) {
      if (!keep.has(u)) continue;
      const top = l.filter(x => x.n >= Math.max(5, total * 0.04)).sort((a, b) => b.n - a.n).slice(0, 3);
      if (top.length) items[u] = top.map(x => x.item);
    }
    const levels = Object.entries(f.num_units || {}).map(([k, s]) => [+k, r3((s.matchup_count || 0) / total), r3(s.matchup_winrate || 0)]).filter(x => x[1] >= 0.05).sort((a, b) => a[0] - b[0]);
    const variations = (f.variations || []).filter(v => (v.matchup_count || 0) >= 15).sort((a, b) => b.matchup_count - a.matchup_count).slice(0, 4)
      .map(v => ({ units: String(v.units).split(","), share: r3(v.matchup_count / total), wr: r3(v.matchup_winrate), place: r3(v.final_place_avg) }));
    return { cluster: String(f.cluster), adds, stars, items, levels, variations };
  }

  // One comp_details answer (MetaTFT comps page, "Options & Quick Start", positioning, units & items) -> small part
  function reduceDetails(r) {
    const total = +((r.overall || {}).count) || 1;
    const levels = (r.levels || []).filter(l => l.stage && l.count >= total * 0.05).map(l => ({ level: +l.level, stage: `${l.stage}-${l.round}` }));
    const early = {};
    for (const [lv, list] of Object.entries(r.early_options || {})) early[lv] = (list || []).slice().sort((a, b) => b.count - a.count).slice(0, 6)
      .map(o => ({ units: String(o.unit_list || "").split("&").filter(Boolean), count: o.count || 0, avg: r3(o.avg), win: r3(o.win) }));
    const options = {};
    for (const [lv, list] of Object.entries(r.options || {})) {
      const l = (list || []).slice().sort((a, b) => b.count - a.count).slice(0, 6);
      if (l.length) options[lv] = l.map(o => ({ units: String(o.units_list || "").split("&").filter(Boolean), count: o.count || 0, avg: r3(o.avg) }));
    }
    const pos = {};
    for (const [u, v] of Object.entries((r.positioning || {}).units || {})) pos[u] = (v.positions || []).slice(0, 4).map(p => [+String(p.cell).replace(/\D/g, ""), p.count || 0]);
    const stars = {}, share = {};
    for (const u of r.unit_stats || []) {
      const t = (u.tiers || []).slice().sort((a, b) => b.count - a.count)[0];
      if (t) stars[u.unit] = t.tier; share[u.unit] = r3((u.count || 0) / total);
    }
    const byUnit = {};
    for (const b of r.builds || []) { if (!b.unit || (b.buildName || []).length < 3) continue; (byUnit[b.unit] = byUnit[b.unit] || []).push(b); }
    const builds = {};
    for (const [u, l] of Object.entries(byUnit)) builds[u] = l.sort((a, b) => (b.count || 0) - (a.count || 0)).slice(0, 2).map(b => ({ items: b.buildName, avg: r3(b.avg), count: b.count || 0 }));
    const final_levels = (r.final_levels || []).map(f => ({ level: +f.level, share: r3((f.count || 0) / total), avg: r3(f.avg) })).sort((a, b) => a.level - b.level);
    return { cluster: String(r.cluster), total, levels, early, options, pos, stars, share, builds, final_levels };
  }
  function lookupMaps(lookup) {
    const U = {}, T = {}, I = {};
    for (const u of lookup.units || []) {
      const v = { name: u.name, cost: u.cost };
      if (u.apiName) U[u.apiName] = v;
      for (const a of u.assetNames || []) if (!U[a]) U[a] = v;
      if (u.characterName && !U[u.characterName]) U[u.characterName] = v;
    }
    for (const t of lookup.traits || []) if (t.apiName) T[t.apiName] = t.name;
    for (const i of lookup.items || []) if (i.apiName) I[i.apiName] = i.name;
    return { U, T, I };
  }
  const prettyApi = a => String(a).replace(/^(TFT\d*_|DA_)/, "").replace(/\d+(_\w+)?$/, "").replace(/([a-z])([A-Z])/g, "$1 $2");

  // overlap of an early board with a final comp's units (share of the board that is in the comp)
  function overlap(a, b) { const B = new Set(b); let k = 0; for (const x of a) if (B.has(x)) k++; return a.length ? k / a.length : 0; }
  function bestMatches(units, comps, key, min, n) {
    return comps.map(c => ({ id: c[key], s: overlap(units, c.units) + overlap(c.units, units) * 0.35 }))
      .filter(x => x.s >= min).sort((a, b) => b.s - a.s).slice(0, n);
  }

  // overview: comps_overview answer; fulls: {"2-<cluster>": reduceFull(...)}; compsData/compsStats: comps_data / comps_stats answers
  const cellRC = n => ({ r: 3 - Math.floor((n - 1) / 7), c: (n - 1) % 7 });
  // place units on the 4x7 board using their most common MetaTFT cells (cell 22-28 = front row)
  function placeUnits(units, pos) {
    const taken = new Set(), out = [];
    const order = units.slice().sort((a, b) => (((pos[b] || [])[0] || [0, 0])[1]) - (((pos[a] || [])[0] || [0, 0])[1]));
    for (const u of order) {
      let cell = ((pos[u] || []).find(p => !taken.has(p[0])) || [])[0];
      if (!cell) { const pref = ((pos[u] || [])[0] || [0])[0] || 1; const row = Math.floor((pref - 1) / 7); for (let d = 0; d < 28 && !cell; d++) for (const n of [pref + d, pref - d]) if (n >= 1 && n <= 28 && !taken.has(n) && (d > 6 || Math.floor((n - 1) / 7) === row)) { cell = n; break; } }
      if (!cell) for (let n = 1; n <= 28; n++) if (!taken.has(n)) { cell = n; break; }
      taken.add(cell); out.push({ api: u, ...cellRC(cell) });
    }
    return out;
  }
  const tierOf = avg => avg <= 4.25 ? "S" : avg <= 4.4 ? "A" : avg <= 4.55 ? "B" : avg <= 4.7 ? "C" : "D";
  function build({ overview, fulls, details, compsData, compsStats, lookup, augTiers }, bunnyComps) {
    const { U, T, I } = lookupMaps(lookup || {});
    const un = a => (U[a] && U[a].name) || prettyApi(a);
    const itn = a => I[a] || prettyApi(a);
    const bm = (bunnyComps || []).map(c => ({ id: c.id, tier: c.tier, units: (c.units || []).map(u => u.name) }));
    const bmMain = bm.filter(c => c.tier !== "Special");
    // final MetaTFT comps
    const placeBy = {};
    let totalGames = 0;
    for (const r of (compsStats && compsStats.results) || []) {
      const k = String(r.cluster || ""); const pl = r.places || [];
      const n = pl[8] || pl.slice(0, 8).reduce((a, b) => a + b, 0);
      if (!k) { totalGames = pl[0] || n; continue; }
      placeBy[k] = { n, avg: n ? pl.slice(0, 8).reduce((a, b, i) => a + b * (i + 1), 0) / n : 0, top4: n ? pl.slice(0, 4).reduce((a, b) => a + b, 0) / n : 0, win: n ? (pl[0] || 0) / n : 0 };
    }
    const totalBoards = Object.values(placeBy).reduce((a, b) => a + b.n, 0) || 1;
    const finals = [];
    for (const [k, d] of Object.entries((compsData && compsData.results && compsData.results.data && compsData.results.data.cluster_details) || {})) {
      const st = placeBy[k]; if (!st || st.n / totalBoards < 0.004) continue;
      const units = String(d.units_string || "").split(",").map(s => s.trim()).filter(Boolean).map(un);
      const name = String(d.name_string || "").split(",").map(s => s.trim()).filter(Boolean).map(a => T[a] || (U[a] && U[a].name) || prettyApi(a)).join(" ") || units.slice(0, 2).join(" ");
      const builds = []; const seen = new Set();
      for (const b of (d.builds || []).slice().sort((a, b) => (b.count || 0) - (a.count || 0))) {
        if (!b.unit || seen.has(b.unit) || (b.buildName || []).length < 3) continue; seen.add(b.unit);
        builds.push({ unit: un(b.unit), items: b.buildName.map(itn) }); if (builds.length >= 3) break;
      }
      const det = (details || {})[k];
      const fin = { id: k, name, units, avg: r3(st.avg), top4: r3(st.top4), win: r3(st.win), pick: r3(st.n / totalBoards), games: st.n, levelling: d.levelling || "", difficulty: d.difficulty, builds, tier: tierOf(st.avg), bm: (bestMatches(units, bmMain, "id", 0.62, 1)[0] || bestMatches(units, bm, "id", 0.75, 1)[0] || {}).id || null };
      if (det) {
        const coreApi = String(d.units_string || "").split(",").map(s => s.trim()).filter(Boolean);
        const carryApi = Object.entries(det.builds || {}).filter(([u]) => (det.share[u] || 0) >= 0.3).sort((a, b) => (b[1][0].count || 0) - (a[1][0].count || 0)).slice(0, 3).map(([u]) => u);
        const cellOf = list => placeUnits(list, det.pos || {}).map(p => ({ r: p.r, c: p.c, name: un(p.api), stars: det.stars[p.api] || 1, items: carryApi.includes(p.api) ? det.builds[p.api][0].items.map(itn) : [] }));
        const boards = [{ name: "Final", level: coreApi.length, core: true, cells: cellOf(coreApi) }];
        for (const [lv, opts] of Object.entries(det.options || {})) { const o = opts[0]; if (!o || o.count < 30) continue; const key = o.units.slice().sort().join(","); if (boards.some(b => b.key === key)) continue; boards.push({ name: `Lvl ${lv}`, level: +lv, key, avg: o.avg, cells: cellOf(o.units) }); }
        const seenK = new Set([coreApi.slice().sort().join(",")]);
        fin.boards = boards.filter(b => { const kk = b.key || coreApi.slice().sort().join(","); if (b.key && seenK.has(kk)) return false; seenK.add(kk); return true; }).map(({ key, ...b }) => b).sort((a, b) => (b.core ? 1 : 0) - (a.core ? 1 : 0) || a.level - b.level);
        fin.carries = carryApi.map(u => ({ unit: un(u), items: det.builds[u][0].items.map(itn), avg: det.builds[u][0].avg, alt: det.builds[u][1] ? det.builds[u][1].items.map(itn) : null }));
        fin.unit_stars = Object.fromEntries(coreApi.map(u => [un(u), det.stars[u] || 1]));
        fin.levels = det.levels;
        fin.early = Object.fromEntries(Object.entries(det.early || {}).map(([lv, l]) => [lv, l.map(o => ({ units: o.units.map(un), win: o.win, avg: o.avg, count: o.count }))]));
        fin.final_levels = det.final_levels;
        const lvMap = {};
        const keyOf = l => l.slice().sort().join(",");
        for (const [lv, l] of Object.entries(det.early || {})) { const seen = new Set(); lvMap[lv] = l.filter(o => { const k = keyOf(o.units); if (seen.has(k)) return false; seen.add(k); return true; }).map(o => ({ units: o.units.map(un), win: o.win, avg: o.avg, count: o.count })); }
        for (const [lv, l] of Object.entries(det.options || {})) {
          const cur = lvMap[lv] || []; const seen = new Set(cur.map(o => keyOf(o.units)));
          for (const o of l) { const names = o.units.map(un); const k = keyOf(names); if (seen.has(k)) continue; seen.add(k); cur.push({ units: names, avg: o.avg, count: o.count }); }
          lvMap[lv] = cur;
        }
        fin.lv = lvMap;
        fin.pos = Object.fromEntries(Object.entries(det.pos || {}).map(([u, p]) => [un(u), p.slice(0, 4)]));
        fin.stars = Object.fromEntries(Object.entries(det.stars || {}).map(([u, v]) => [un(u), v]));
        fin.flex = Object.entries(det.share || {}).filter(([u, v]) => v >= 0.05 && !coreApi.includes(u)).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([u, v]) => ({ name: un(u), share: v }));
        fin.core_share = Object.fromEntries(coreApi.map(u => [un(u), det.share[u] || 0]));
      }
      finals.push(fin);
    }
    finals.sort((a, b) => a.avg - b.avg);
    // early boards
    const ov = (overview && overview.comps_overview) || {};
    const stages = {};
    for (const [sk, sv] of Object.entries(ov)) {
      const s = +sk.replace(/\D/g, ""); const total = (sv.stats && sv.stats.matchup_count) || 1;
      stages[s] = (sv.comps || []).map((c, i) => {
        const api = String(c.name).split(","); const f = (fulls || {})[`${s}-${c.cluster}`] || {};
        const all = c.stats || {}; const lt = c.latest_stats || {}; const st = (lt.matchup_count || 0) >= 150 ? lt : all;
        const fl = c.forwards_links || []; const sum = fl.reduce((a, b) => a + b, 0) || 1;
        return {
          id: `${s}-${c.cluster}`, i, units: api.map(un),
          stars: Object.fromEntries(Object.entries(f.stars || {}).filter(([, v]) => v > 1).map(([a, v]) => [un(a), v])),
          wr: r3(st.matchup_winrate), place: r3(st.final_place_avg), hp: Math.round(st.avg_hp || 0), n: all.matchup_count || 0,
          pick: r3((all.matchup_count || 0) / total), latest: st === lt,
          next: fl.map((v, j) => [j, v / sum]).filter(x => x[1] >= 0.04).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([j, p]) => ({ to: j, share: r3(p) })),
          adds: (f.adds || []).map(a => ({ name: un(a.api), share: a.share, wr: a.wr, place: a.place })),
          items: Object.fromEntries(Object.entries(f.items || {}).map(([u, l]) => [un(u), l.map(itn)])),
          levels: f.levels || [], variations: (f.variations || []).map(v => ({ ...v, units: v.units.map(un) }))
        };
      });
    }
    // next links -> ids of the next stage
    for (const s of Object.keys(stages)) for (const c of stages[s]) c.next = c.next.map(x => ({ id: stages[+s + 1] && stages[+s + 1][x.to] ? stages[+s + 1][x.to].id : null, share: x.share })).filter(x => x.id);
    // where a board ends up: stage-5 boards matched to BunnyMuffins comps and MetaTFT final comps, pulled back through the links
    const byId = {}; for (const s of Object.keys(stages)) for (const c of stages[s]) byId[c.id] = c;
    const maxS = Math.max(...Object.keys(stages).map(Number));
    function makeLeads(targets, key) {
      const memo = {};
      const f = id => {
        if (memo[id]) return memo[id];
        const c = byId[id]; const out = {};
        const s = +id.split("-")[0];
        if (s >= maxS || !c.next.length) { const own = bestMatches(c.units, targets, key, c.units.length >= 7 ? 0.55 : 0.75, 2); for (const m of own) out[m.id] = (out[m.id] || 0) + 1 / own.length; }
        else for (const x of c.next) for (const [k, p] of Object.entries(f(x.id))) out[k] = (out[k] || 0) + p * x.share;
        return (memo[id] = out);
      };
      return f;
    }
    const norm1 = l => { const tot = Object.values(l).reduce((a, b) => a + b, 0) || 1; return Object.entries(l).map(([id, p]) => ({ id, p: r3(p / tot) })).filter(x => x.p >= 0.06).sort((a, b) => b.p - a.p).slice(0, 4); };
    const leadsB = makeLeads(bmMain, "id"), leadsM = makeLeads(finals, "id");
    for (const c of Object.values(byId)) {
      c.leads = norm1(leadsB(c.id));
      c.leads_mt = norm1(leadsM(c.id));
      c.final = (bestMatches(c.units, finals, "id", c.units.length >= 7 ? 0.6 : 2, 1)[0] || {}).id || null;
    }
    const aug = {};
    for (const t of (augTiers && augTiers.tiers) || []) for (const a of t.aug || []) if (!aug[a]) aug[a] = t.tier;
    return {
      updated: (overview && (overview.lastUpdated || overview.clustering_created_at)) || "", sample: (overview && overview.sampleSize) || 0,
      fetched: new Date().toISOString(), stages, finals, total_games: totalGames, total_boards: totalBoards, augments: aug
    };
  }
  root.MetaParse = { reduceFull, reduceDetails, build, lookupMaps };
})(typeof window !== "undefined" ? window : globalThis);
