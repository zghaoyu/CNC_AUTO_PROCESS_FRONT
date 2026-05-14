import { app, BrowserWindow, ipcMain, dialog } from 'electron'

import path from 'path'
import { fileURLToPath } from 'url'
import { writeFile } from 'fs/promises';

function createWindow() {
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)

  const win = new BrowserWindow({
    width: 800,
    height: 600,
    icon: path.join(__dirname, '../my-electron-app.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  // 尝试加载页面
  const loadPage = async () => {
    try {
      if (process.env.NODE_ENV === 'development') {
        await win.loadURL('http://localhost:3000')
      } else {
        await win.loadURL('http://localhost:3000')
        // console.error("no development env!!!")
        // await win.loadFile(path.join(__dirname, 'build/index.html'))
      }
      // win.webContents.openDevTools()
    } catch (e) {
      console.error('加载失败:', e)
      // win.loadFile(path.join(__dirname, 'build/index.html'))
    }
  }

  loadPage()
}

export const sms = async (event, files) => {
  // 1. 弹出“选择文件夹”对话框
  const result = await dialog.showOpenDialog({
    title: '选择保存文件夹',
    properties: ['openDirectory', 'createDirectory', 'promptToCreate'], // 支持新建文件夹
    defaultPath: app.getPath('downloads'), // 默认打开下载目录
  });

  if (result.canceled || !result.filePaths[0]) {
    return { success: false, message: '用户取消了操作' };
  }

  const dirPath = result.filePaths[0];
  const savedPaths = [];

  try {
    // 2. 遍历所有文件，逐一写入（可改为并行，但需注意文件名冲突）
    for (const file of files) {
      const f =  {
        name: file.file_name,
        content: Buffer.from(file.file, 'base64'),
      }

      // 清理文件名：移除非法字符（Windows 不允许 \ / : * ? " < > |）
      const safeName = f.name
        .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') // 替换非法字符为下划线
        .replace(/(^\.+|\.+$)/g, ''); // 移除开头/结尾的点（避免 . 或 ..）

      const fullPath = path.join(dirPath, safeName);


      await writeFile(fullPath, f.content, { flag: 'w' });

      savedPaths.push(fullPath);
    }

    return {
      success: true,
      savedPaths,
      message: `成功保存 ${savedPaths.length} 个文件`,
    }
  } catch (error) {
    console.error('批量保存失败:', error);
    return {
      success: false,
      message: (error).message,
    };
  }
}

// ✅ 核心：处理批量保存文件的 IPC 调用
ipcMain.handle('save-multiple-files', sms);

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

export { }