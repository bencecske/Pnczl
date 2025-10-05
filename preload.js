const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openProgram: (path) => ipcRenderer.invoke('open-program', path),
  windowControl: (action) => ipcRenderer.send('window-control', action),
  saveFile: (fileName, content) => ipcRenderer.send("save-file", { fileName, content }),
});