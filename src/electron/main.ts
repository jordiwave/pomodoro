import { app, BrowserWindow, ipcMain, Notification, screen } from 'electron'
import path from 'path'

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize
  const win = new BrowserWindow({
    width: Math.min(920, width),
    height: Math.min(760, height),
    minWidth: 700,
    minHeight: 600,
    titleBarStyle: 'hiddenInset',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const isDev = process.env.NODE_ENV === 'development'

  win.once('ready-to-show', () => {
    win.show()
    if (isDev) {
      win.webContents.openDevTools()
    }
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
    // Retry loading while Vite is still booting in dev
    win.webContents.on('did-fail-load', () => {
      setTimeout(() => {
        if (!win.isDestroyed()) win.loadURL('http://localhost:5173')
      }, 500)
    })
  } else {
    win.loadFile(path.join(__dirname, '../renderer/index.html'))
  }

  return win
}

let mainWindow: BrowserWindow | null = null

app.whenReady().then(() => {
  mainWindow = createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      mainWindow = createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

ipcMain.handle('show-notification', async (_event, title: string, body: string) => {
  const notification = new Notification({
    title,
    body,
    silent: false,
  })
  notification.show()
  return true
})

ipcMain.handle('notification-permission', async () => {
  if (!Notification.isSupported()) {
    return 'denied'
  }
  // Electron desktop apps have notification permission by default
  return 'granted'
})
