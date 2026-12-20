// TFT Bunny Coach — Electron main process.
// Serves the app from app:// and gives the page the same small "desktop" API it used inside Claude
// (files, running curl/PowerShell, global shortcuts, notifications, window control).
const { app, BrowserWindow, ipcMain, globalShortcut, Notification, protocol, net, screen, shell, Menu, desktopCapturer } = require("electron");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { exec } = require("child_process");
const { pathToFileURL } = require("url");

const APP_DIR = path.join(__dirname, "app");
const CFG_FILE = () => path.join(app.getPath("userData"), "window.json");

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },
]);

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
let cfg = { mode: "full", bounds: {}, opacity: 1 };
try { cfg = { ...cfg, ...JSON.parse(fs.readFileSync(CFG_FILE(), "utf8")) }; } catch {}
const saveCfg = () => { try { fs.writeFileSync(CFG_FILE(), JSON.stringify(cfg)); } catch {} };

const MODES = {
  full: { width: 1240, height: 900, minWidth: 420, minHeight: 500, frame: true, alwaysOnTop: false },
  mini: { width: 470, height: 780, minWidth: 360, minHeight: 400, frame: false, alwaysOnTop: true },
};

function createWindow() {
  const m = MODES[cfg.mode] || MODES.full;
  const b = cfg.bounds[cfg.mode] || {};
  const w = new BrowserWindow({
    width: b.width || m.width, height: b.height || m.height, x: b.x, y: b.y,
    minWidth: m.minWidth, minHeight: m.minHeight, frame: m.frame,
    backgroundColor: "#16121f", title: "TFT Bunny Coach", autoHideMenuBar: true,
    icon: path.join(__dirname, "build", "icon.ico"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  if (m.alwaysOnTop) w.setAlwaysOnTop(true, "screen-saver");
  w.setOpacity(cfg.mode === "mini" ? (cfg.opacity || 1) : 1);
  const remember = () => { if (!w.isDestroyed() && !w.isMinimized()) { cfg.bounds[cfg.mode] = w.getBounds(); saveCfg(); } };
  w.on("resized", remember); w.on("moved", remember);
  // open outside links in the normal browser, never inside the app
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  w.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("app://")) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  w.loadURL("app://tbc/index.html");
  return w;
}

function switchMode(mode) {
  if (!MODES[mode] || mode === cfg.mode) return;
  cfg.mode = mode; saveCfg();
  const old = win; win = createWindow(); if (old && !old.isDestroyed()) old.destroy();
}

// ---- IPC: the desktop API ----
ipcMain.handle("fs:readFile", async (_e, p, enc) => { const d = await fs.promises.readFile(p); return enc ? d.toString(enc) : new Uint8Array(d); });
ipcMain.handle("fs:writeFile", async (_e, p, data, enc) => { await fs.promises.writeFile(p, typeof data === "string" ? data : Buffer.from(data), typeof data === "string" ? (enc || "utf8") : undefined); });
ipcMain.handle("fs:exists", async (_e, p) => fs.existsSync(p));
ipcMain.handle("fs:mkdir", async (_e, p, o) => { await fs.promises.mkdir(p, { recursive: !!(o && o.recursive) }); });
ipcMain.handle("os:homedir", () => os.homedir());
ipcMain.handle("os:tmpdir", () => os.tmpdir());
ipcMain.handle("exec", (_e, cmd, opts) => new Promise((resolve) => {
  exec(cmd, { timeout: (opts && opts.timeout) || 60000, windowsHide: true, maxBuffer: 64 * 1024 * 1024 }, (err, stdout, stderr) => {
    resolve({ code: err ? (typeof err.code === "number" ? err.code : 1) : 0, stdout: String(stdout || ""), stderr: String(stderr || "") });
  });
}));
// HTTP from the main process (no curl needed): retries on 429/5xx, limited parallelism
const UA = "TFT-Bunny-Coach/" + app.getVersion();
async function httpGet(url, tries = 4) {
  let last = "";
  for (let i = 0; i < tries; i++) {
    try {
      const r = await net.fetch(url, { headers: { "User-Agent": UA, Accept: "application/json,*/*" } });
      const text = await r.text();
      if (r.ok) return { ok: true, status: r.status, text };
      last = "HTTP " + r.status;
      if (r.status !== 429 && r.status < 500) return { ok: false, status: r.status, text };
    } catch (e) { last = String(e && e.message || e); }
    await new Promise((s) => setTimeout(s, 800 * (i + 1) * (i + 1)));
  }
  return { ok: false, status: 0, text: last };
}
ipcMain.handle("http:get", (_e, url) => httpGet(url));
ipcMain.handle("http:many", async (_e, jobs, conc) => {
  let i = 0, ok = 0; const n = Math.max(1, Math.min(8, conc || 3));
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < jobs.length) { const j = jobs[i++]; const r = await httpGet(j.url); if (r.ok) { try { await fs.promises.writeFile(j.file, r.text, "utf8"); ok++; } catch {} } }
  }));
  return { ok, total: jobs.length };
});
ipcMain.handle("notify", (_e, o) => { try { new Notification({ title: (o && o.title) || "TFT Bunny Coach", body: String((o && o.body) || "") }).show(); } catch {} });
ipcMain.handle("gs:register", (e, acc) => {
  try { globalShortcut.unregister(acc); return globalShortcut.register(acc, () => { if (win && !win.isDestroyed()) win.webContents.send("gs:fire", acc); }); } catch { return false; }
});
ipcMain.handle("win:show", () => { if (win) { win.show(); win.focus(); } });
ipcMain.handle("win:hide", () => { if (win) win.hide(); });
ipcMain.handle("win:setOptions", (_e, o) => { const mode = o && o.frame === false ? "mini" : "full"; if (mode !== cfg.mode) setTimeout(() => switchMode(mode), 50); });
ipcMain.handle("win:place", (_e, o) => {
  if (!win) return; const wa = screen.getDisplayMatching(win.getBounds()).workArea; const [w, h] = win.getSize(); const mg = (o && o.margin) || 12;
  win.setPosition(Math.round(wa.x + wa.width - w - mg), Math.round(wa.y + mg));
});
ipcMain.handle("win:setOpacity", (_e, v) => { const x = Math.min(1, Math.max(0.3, +v || 1)); cfg.opacity = x; saveCfg(); if (win && cfg.mode === "mini") win.setOpacity(x); });
ipcMain.handle("win:getOpacity", () => cfg.opacity || 1);
ipcMain.handle("win:close", () => { if (win) win.close(); });
ipcMain.handle("win:minimize", () => { if (win) win.minimize(); });
ipcMain.handle("app:version", () => app.getVersion());

// ---------------- live game state ----------------
const sendLive = (msg) => { if (win && !win.isDestroyed()) win.webContents.send("live", msg); };
const liveState = { gep: "off", gepGame: null, gepFeatures: null, gepLast: 0, gepError: "", screen: "off", screenMsg: "", window: "" };

// 1) Overwolf game events (only when started with ow-electron and Overwolf dev credentials)
const TFT_IDS = new Set([21570, 5426, 28164]);
const GEP_FEATURES = ["me", "store", "board", "bench", "match_info", "roster", "game_info"]; // no augment data
function setupOverwolf() {
  if (!app.overwolf || !app.overwolf.packages) { liveState.gep = "unavailable"; return; }
  liveState.gep = "loading";
  app.overwolf.packages.on("failed-to-initialize", (_e, name) => { if (name === "gep") { liveState.gep = "failed"; sendLive({ type: "status", ...liveState }); } });
  app.overwolf.packages.on("ready", (_e, name) => {
    if (name !== "gep") return;
    const gep = app.overwolf.packages.gep; liveState.gep = "ready"; sendLive({ type: "status", ...liveState });
    gep.on("game-detected", async (e, gameId, gname) => {
      if (!TFT_IDS.has(gameId) && !/teamfight|tft|league of legends/i.test(String(gname))) return;
      e.enable(); liveState.gepGame = gameId; liveState.gep = "game";
      for (let i = 0; i < 10; i++) {
        try { await gep.setRequiredFeatures(gameId, GEP_FEATURES); liveState.gepFeatures = GEP_FEATURES; break; }
        catch (err) { liveState.gepError = String(err && err.message || err); await new Promise((s) => setTimeout(s, 2000)); }
      }
      sendLive({ type: "status", ...liveState });
      try { const info = await gep.getInfo(gameId); sendLive({ type: "gep-snapshot", info }); } catch {}
    });
    gep.on("new-info-update", (_e, gameId, data) => { liveState.gepLast = Date.now(); sendLive({ type: "gep-info", gameId, data }); });
    gep.on("new-game-event", (_e, gameId, data) => { liveState.gepLast = Date.now(); sendLive({ type: "gep-event", gameId, data }); });
    gep.on("game-exit", () => { liveState.gep = "ready"; liveState.gepGame = null; sendLive({ type: "status", ...liveState }); sendLive({ type: "gep-exit" }); });
    gep.on("elevated-privileges-required", () => { liveState.gep = "elevated"; sendLive({ type: "status", ...liveState }); });
    gep.on("error", (_e, _g, err) => { liveState.gepError = String(err); });
  });
}

// 2) Shop read from the screen (local OCR of the TFT window)
const { ShopReader } = require("./native/shopreader");
let capWin = null, reader = null, scrTimer = null, capId = null;
const TFT_WIN = /league of legends \(tm\) client|teamfight tactics|^tft$|^tft[ -]?client/i;
function ensureReader() {
  if (reader) return reader;
  reader = new ShopReader({
    dataDir: app.getPath("userData"),
    langPath: path.join(__dirname, "node_modules", "@tesseract.js-data", "eng", "4.0.0").replace("app.asar", "app.asar.unpacked"),
    onShop: (s) => { if (process.env.TBC_DEBUG) console.log("SHOP", JSON.stringify(s)); sendLive({ type: "shop", ...s }); },
    onStatus: (s, msg) => { if (liveState.screen !== s || msg) { liveState.screen = s; liveState.screenMsg = msg || ""; sendLive({ type: "status", ...liveState }); } },
  });
  return reader;
}
function ensureCapWin() {
  if (capWin && !capWin.isDestroyed()) return capWin;
  capWin = new BrowserWindow({ show: false, width: 200, height: 100, webPreferences: { preload: path.join(__dirname, "native", "capture-preload.js"), contextIsolation: true, sandbox: true, backgroundThrottling: false } });
  capWin.loadFile(path.join(__dirname, "native", "capture.html"));
  if (process.env.TBC_DEBUG) capWin.webContents.on("console-message", (_e, lvl, msg) => console.log("CAPLOG", lvl, msg));
  return capWin;
}
ipcMain.on("cap:frame", async (_e, png, meta) => { if (process.env.TBC_DEBUG) console.log("FRAME", png.length, JSON.stringify(meta)); const r = await ensureReader().frame(png, meta); if (process.env.TBC_DEBUG) console.log("RES", r, JSON.stringify(reader.debug), liveState.screen, liveState.screenMsg); if (r === "confirm" && capWin && !capWin.isDestroyed()) capWin.webContents.send("cap:force"); });
ipcMain.on("cap:status", (_e, s, msg) => { if (process.env.TBC_DEBUG) console.log("CAPSTATUS", s, msg); liveState.screen = s; liveState.screenMsg = msg; sendLive({ type: "status", ...liveState }); });
async function scanWindows() {
  try {
    const srcs = await desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 0, height: 0 }, fetchWindowIcons: false });
    const s = srcs.find((x) => TFT_WIN.test(String(x.name).trim()) && !/bunny|metatft|coach/i.test(x.name));
    if (process.env.TBC_DEBUG) console.log("WINS", srcs.map((x) => x.name).join(" | "));
    if (s && s.id !== capId) {
      capId = s.id; liveState.window = s.name; ensureReader().reset();
      const cw = ensureCapWin(); const go = () => cw.webContents.send("cap:start", s.id);
      if (cw.webContents.isLoading()) cw.webContents.once("did-finish-load", go); else go();
    } else if (!s && capId) {
      capId = null; liveState.window = ""; liveState.screen = "waiting"; if (capWin && !capWin.isDestroyed()) capWin.webContents.send("cap:stop");
      sendLive({ type: "status", ...liveState });
    } else if (!s) { if (liveState.screen !== "waiting") { liveState.screen = "waiting"; sendLive({ type: "status", ...liveState }); } }
  } catch (e) { liveState.screen = "error"; liveState.screenMsg = String(e && e.message || e); }
}
ipcMain.handle("live:screen", (_e, on, names) => {
  if (names && names.length) ensureReader().setNames(names);
  if (on && !scrTimer) { liveState.screen = "waiting"; scanWindows(); scrTimer = setInterval(scanWindows, 3000); }
  if (!on && scrTimer) { clearInterval(scrTimer); scrTimer = null; capId = null; liveState.screen = "off"; if (capWin && !capWin.isDestroyed()) capWin.webContents.send("cap:stop"); if (reader) reader.stop(); }
  return { ...liveState };
});
ipcMain.handle("live:status", () => ({ ...liveState }));
ipcMain.handle("live:diag", async () => {
  let wins = [];
  try { wins = (await desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 0, height: 0 }, fetchWindowIcons: false })).map((x) => x.name).filter(Boolean).slice(0, 40); } catch {}
  return { ...liveState, windows: wins, ocr: reader ? reader.debug : null, shotFile: path.join(app.getPath("userData"), "shop-last.png"), overwolf: !!app.overwolf };
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  protocol.handle("app", (req) => {
    const u = new URL(req.url);
    const rel = decodeURIComponent(u.pathname).replace(/^\/+/, "") || "index.html";
    const file = path.normalize(path.join(APP_DIR, rel));
    if (!file.startsWith(APP_DIR)) return new Response("forbidden", { status: 403 });
    return net.fetch(pathToFileURL(file).toString());
  });
  setupOverwolf();
  win = createWindow();
  if (process.env.TBC_FAKE_GEP) { // test hook: replay recorded game events from a JSON file
    win.webContents.once("did-finish-load", () => { try { const list = JSON.parse(fs.readFileSync(process.env.TBC_FAKE_GEP, "utf8")); list.forEach((msg, i) => setTimeout(() => sendLive(msg), 2500 + i * 300)); } catch (e) { console.error(e); } });
  }
  app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });
  if (app.isPackaged) {
    try {
      const { autoUpdater } = require("electron-updater");
      autoUpdater.checkForUpdatesAndNotify().catch(() => {});
      setInterval(() => autoUpdater.checkForUpdatesAndNotify().catch(() => {}), 4 * 3600 * 1000);
    } catch {}
  }
});
app.on("will-quit", () => globalShortcut.unregisterAll());
app.on("window-all-closed", () => app.quit());
