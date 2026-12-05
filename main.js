const { app, BrowserWindow, ipcMain, safeStorage, net, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const keyFile = () => path.join(app.getPath('userData'), 'claude-key.bin');

ipcMain.handle('key:get', () => {
  try {
    const b = fs.readFileSync(keyFile());
    return safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(b) : b.toString('utf8');
  } catch (e) { return ''; }
});
ipcMain.handle('key:set', (_e, k) => {
  try {
    k = String(k || '').trim();
    if (!k) { try { fs.unlinkSync(keyFile()); } catch (e) {} return true; }
    fs.writeFileSync(keyFile(), safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(k) : Buffer.from(k, 'utf8'));
    return true;
  } catch (e) { return false; }
});
// Claude API call is made here (not in the page) so no CORS / browser-access flags are needed
ipcMain.handle('claude', async (_e, key, body) => {
  try {
    const r = await net.fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': String(key || ''), 'anthropic-version': '2023-06-01' },
      body: JSON.stringify(body)
    });
    let json = null; try { json = await r.json(); } catch (e) {}
    return { status: r.status, json };
  } catch (e) { return { status: 0, json: null }; }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 900, minHeight: 600,
    backgroundColor: '#050507', title: 'Casing Design', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'graphical.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
}
Menu.setApplicationMenu(null);
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
