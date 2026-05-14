export function parseDjangoErrorString(str: string) {
  // 移除 ErrorDetail(...) 包装
  let processedStr = str
    .replace(/ErrorDetail\(string='([^']*)', code='([^']*)'\)/g, '"$1"')
    .replace(/'/g, '"') // 将单引号替换为双引号
    .replace(/None/g, 'null') // 处理 None 值
    .replace(/True/g, 'true') // 处理布尔值
    .replace(/False/g, 'false');

  try {
    return JSON.parse(processedStr);
  } catch (error) {
    console.error('解析失败:', error);
    return null;
  }
}