"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
function createWindow() {
    const { width, height } = electron_1.screen.getPrimaryDisplay().workAreaSize;
    const win = new electron_1.BrowserWindow({
        width: Math.min(920, width),
        height: Math.min(760, height),
        minWidth: 700,
        minHeight: 600,
        titleBarStyle: 'hiddenInset',
        show: false,
        webPreferences: {
            preload: path_1.default.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
        },
    });
    const isDev = process.env.NODE_ENV === 'development';
    win.once('ready-to-show', () => {
        win.show();
        if (isDev) {
            win.webContents.openDevTools();
        }
    });
    if (isDev) {
        win.loadURL('http://localhost:5173');
        // Retry loading while Vite is still booting in dev
        win.webContents.on('did-fail-load', () => {
            setTimeout(() => {
                if (!win.isDestroyed())
                    win.loadURL('http://localhost:5173');
            }, 500);
        });
    }
    else {
        win.loadFile(path_1.default.join(__dirname, '../renderer/index.html'));
    }
    return win;
}
let mainWindow = null;
electron_1.app.whenReady().then(() => {
    mainWindow = createWindow();
    electron_1.app.on('activate', () => {
        if (electron_1.BrowserWindow.getAllWindows().length === 0) {
            mainWindow = createWindow();
        }
    });
});
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        electron_1.app.quit();
    }
});
electron_1.ipcMain.handle('show-notification', async (_event, title, body) => {
    const notification = new electron_1.Notification({
        title,
        body,
        silent: false,
    });
    notification.show();
    return true;
});
electron_1.ipcMain.handle('notification-permission', async () => {
    if (!electron_1.Notification.isSupported()) {
        return 'denied';
    }
    // Electron desktop apps have notification permission by default
    return 'granted';
});
