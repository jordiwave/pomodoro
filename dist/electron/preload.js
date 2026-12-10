"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    showNotification: (title, body) => electron_1.ipcRenderer.invoke('show-notification', title, body),
    requestNotificationPermission: () => electron_1.ipcRenderer.invoke('notification-permission'),
});
