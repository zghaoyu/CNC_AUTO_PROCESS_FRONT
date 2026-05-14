import { setLoading } from "../features";
import store from "../store";
import JSZip from 'jszip';

export async function downloadAsZip(files: any[], file_name: string) {
  const zip = new JSZip();

  for (const f of files) {
    const { file, file_name } = f;
    const byteString = atob(file);
    const byteArray = new Uint8Array(byteString.length);
    for (let i = 0; i < byteString.length; i++) {
      byteArray[i] = byteString.charCodeAt(i);
    }
    zip.file(file_name, byteArray);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  downloadWithStandardMethod(blob, `${file_name}.zip`);
  store.dispatch(setLoading(false))
}

export async function downLoadFilesByIpc(files: any, is_pdf = false) {
  try {

    const isElectron = (window as any).ENV?.isElectronApp || (window as any).isElectronApp;

    // 浏览器启动的网页
    if (!isElectron) {
      if (is_pdf) {
        downloadWithStandardMethod(files[0], files[1])
        return
      }

      files.forEach((f: any) => {
        const { file, file_name, mime_type } = f
        const byteCharacters = atob(file)
        const byteNumbers = new Array(byteCharacters.length)

        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i)
        }
        const byteArray = new Uint8Array(byteNumbers)
        const blob = new Blob([byteArray], { type: mime_type })

        downloadWithStandardMethod(blob, file_name)
      })

      store.dispatch(setLoading(false))
      return
    }

    // 调用主进程的 IPC 方法
    const result = await (window as any).electronAPI.saveMultipleFiles(files);

    if (result.success) {
      store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: result.message, type: "success" } })
    } else {
      store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: result.message, type: "error" } })
    }
  } catch (error) {
    store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '发生错误，请重试', type: "error" } })
    console.error('IPC 调用失败:', error);
  }
}

export const blobToArrayBuffer = (blob: Blob): Promise<ArrayBuffer> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(blob);
  });
};

export const downloadWithStandardMethod = async (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export async function DownloadFB(content: string, filename: string, mimeType: string = 'text/plain') {
  const w: any = window
  if (!('showDirectoryPicker' in window)) {
    store.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '浏览器不支持选择路径保存文件！', type: "error" } })
    return;
  }

  try {
    const dirHandle = await w.showDirectoryPicker();
    const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();

    store.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '保存成功！', type: "success" } })
  } catch (error) {
    console.warn('Directory picker failed, falling back to standard download:', error);
  }
}

export const downloadBlobToDirectory = async (blob: Blob, filename: string) => {
  const w: any = window
  if (!('showDirectoryPicker' in window)) {
    store.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '浏览器不支持选择路径保存文件！', type: "error" } })
    return;
  }

  try {
    const dirHandle = await w.showDirectoryPicker();
    const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();

    const arrayBuffer = await blobToArrayBuffer(blob);
    await writable.write(arrayBuffer);
    await writable.close();

    store.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '保存成功！', type: "success" } })
  } catch (error) {
    console.warn('目录保存失败，降级到标准下载:', error);
  }
}