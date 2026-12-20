// Gives the page the same "desktop" API shape it had inside Claude, backed by Electron.
const { contextBridge, ipcRenderer } = require("electron");

const shortcuts = {};
ipcRenderer.on("gs:fire", (_e, acc) => { try { shortcuts[acc] && shortcuts[acc](); } catch {} });

const ALL = { "full-access": "granted", shortcuts: "granted", notifications: "granted", overlay: "granted" };
const desktop = {
  fs: {
    readFile: (p, enc) => ipcRenderer.invoke("fs:readFile", p, enc),
    writeFile: (p, data, enc) => ipcRenderer.invoke("fs:writeFile", p, data, enc),
    exists: (p) => ipcRenderer.invoke("fs:exists", p),
    mkdir: (p, o) => ipcRenderer.invoke("fs:mkdir", p, o),
  },
  os: { homedir: () => ipcRenderer.invoke("os:homedir"), tmpdir: () => ipcRenderer.invoke("os:tmpdir") },
  childProcess: { exec: (cmd, o) => ipcRenderer.invoke("exec", cmd, o) },
  http: { get: (url) => ipcRenderer.invoke("http:get", url), many: (jobs, conc) => ipcRenderer.invoke("http:many", jobs, conc) },
  live: {
    on: (cb) => ipcRenderer.on("live", (_e, m) => { try { cb(m); } catch {} }),
    screen: (on, names) => ipcRenderer.invoke("live:screen", on, names),
    status: () => ipcRenderer.invoke("live:status"),
    diag: () => ipcRenderer.invoke("live:diag"),
  },
  notification: { show: (o) => ipcRenderer.invoke("notify", o) },
  globalShortcut: { register: async (acc, cb) => { shortcuts[acc] = cb; const ok = await ipcRenderer.invoke("gs:register", acc); if (!ok) throw new Error("shortcut taken: " + acc); } },
  permissions: { state: async () => ({ ...ALL }), request: async () => ({ ...ALL }), manage: async () => {} },
  install: { state: async () => "installed" },
  app: { dock: { setIcon: async () => {} }, version: () => ipcRenderer.invoke("app:version") },
  window: {
    show: () => ipcRenderer.invoke("win:show"),
    hide: () => ipcRenderer.invoke("win:hide"),
    setOptions: (o) => ipcRenderer.invoke("win:setOptions", o),
    place: (o) => ipcRenderer.invoke("win:place", o),
    setOpacity: (v) => ipcRenderer.invoke("win:setOpacity", v),
    getOpacity: () => ipcRenderer.invoke("win:getOpacity"),
    close: () => ipcRenderer.invoke("win:close"),
    minimize: () => ipcRenderer.invoke("win:minimize"),
  },
};

contextBridge.exposeInMainWorld("TBC_NATIVE", true);
contextBridge.exposeInMainWorld("claude", { use: async (name) => (name === "desktop" ? desktop : null) });
