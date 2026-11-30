const { app, BrowserWindow, Menu, nativeTheme, shell } = require('electron');
const path = require('path');

const WEB_DIR = path.join(__dirname, 'web');

// Nur eigene Seiten (file://) dürfen im App-Fenster geöffnet werden.
function isInternal(url) {
  return url.startsWith('file://');
}

function openExternal(url) {
  if (/^(https?|mailto):/i.test(url)) shell.openExternal(url);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    minWidth: 360,
    minHeight: 400,
    // Fenster erst zeigen, wenn die Seite gezeichnet ist; Hintergrund passend zum
    // Windows-Farbschema, damit beim Start nichts hell aufblitzt
    show: false,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#0f1318' : '#f4f5f7',
    icon: path.join(WEB_DIR, 'icons', 'icon-512.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.once('ready-to-show', () => win.show());

  // Links mit target="_blank" bzw. window.open
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternal(url)) {
      win.loadURL(url);
    } else {
      openExternal(url);
    }
    return { action: 'deny' };
  });

  // Normale Links: externe Adressen im Standardbrowser öffnen
  win.webContents.on('will-navigate', (event, url) => {
    if (!isInternal(url)) {
      event.preventDefault();
      openExternal(url);
    }
  });

  win.loadFile(path.join(WEB_DIR, 'index.html'));
}

// Keine Menüleiste
Menu.setApplicationMenu(null);

// Nur eine Instanz: ein zweiter Start holt das vorhandene Fenster nach vorn
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });

  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
