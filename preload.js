const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("whatsLite", {
  goBack: () => ipcRenderer.send("nav:back"),
  goForward: () => ipcRenderer.send("nav:forward"),
  reload: () => ipcRenderer.send("nav:reload"),
  hardReload: () => ipcRenderer.send("nav:hardReload"),
  openDevTools: () => ipcRenderer.send("nav:devtools"),
});
