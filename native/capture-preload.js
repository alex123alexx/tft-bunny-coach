const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("cap", {
  onStart: (cb) => ipcRenderer.on("cap:start", (_e, id) => cb(id)),
  onStop: (cb) => ipcRenderer.on("cap:stop", () => cb()),
  onForce: (cb) => ipcRenderer.on("cap:force", () => cb()),
  frame: (png, meta) => ipcRenderer.send("cap:frame", png, meta),
  status: (s, msg) => ipcRenderer.send("cap:status", s, msg || ""),
});
