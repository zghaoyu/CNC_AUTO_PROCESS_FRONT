// preload.js
const { contextBridge, ipcRenderer } = require('electron');

// 1. 暴露安全API到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 安全方法：获取版本信息
  getVersions: () => ({
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  }),

  // 安全方法：文件操作
  readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),
  
  // 安全事件：通知渲染进程
  onUpdate: (callback) => ipcRenderer.on('update-available', callback),
  
  // 带验证的方法：打开对话框
  openDialog: (options) => {
    // 输入验证
    if (typeof options !== 'object') throw new Error('无效参数')
    return ipcRenderer.invoke('open-dialog', options)
  },

  saveMultipleFiles: (files) => ipcRenderer.invoke('save-multiple-files', files)
})

// 2. 注入环境变量
process.env.NODE_ENV !== 'development' && contextBridge.exposeInMainWorld('ENV', {
  API_URL: process.env.API_URL,
  isElectronApp: true
})

window.isElectronApp = true

// 3. 防范安全漏洞
// window.addEventListener('DOMContentLoaded', () => {
//   // 移除危险Node.js引用
//   delete window.require
//   delete window.process
// })