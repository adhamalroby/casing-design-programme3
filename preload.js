const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', {
  keyGet: () => ipcRenderer.invoke('key:get'),
  keySet: k => ipcRenderer.invoke('key:set', k),
  claude: (key, body) => ipcRenderer.invoke('claude', key, body)
});
