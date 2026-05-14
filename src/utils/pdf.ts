import { jsPDF } from 'jspdf';

// 声明扩展 jsPDF 类型以支持自定义字体
// declare module 'jspdf' {
//   interface jsPDF {
//     addFont: (presetFont: string, fontName: string, fontStyle: string) => void;
//   }
// }

// 字体配置接口
interface FontConfig {
  name: string;
  style: string;
  file: string;
}

// 字体配置
export const fontConfigs: FontConfig[] = [
  {
    name: 'NotoSansCJKsc',
    style: 'normal',
    file: '/fonts/NotoSansCJKsc-Regular.ttf'
  },
  {
    name: 'NotoSansCJKsc',
    style: 'bold',
    file: '/fonts/NotoSansCJKsc-Bold.ttf'
  }
];

// 加载字体文件的函数
export const loadFont = async (fontPath: string): Promise<ArrayBuffer> => {
  const response = await fetch(fontPath);
  if (!response.ok) {
    throw new Error(`无法加载字体文件: ${fontPath}`);
  }
  return response.arrayBuffer();
};

// 初始化 PDF 并加载字体
export const createChinesePDF = async (): Promise<jsPDF> => {
  const doc = new jsPDF();
  
  try {
    // 加载所有字体
    for (const config of fontConfigs) {
      const fontData = await loadFont(config.file);
      // 将字体添加到 jsPDF
      doc.addFileToVFS(`${config.name}-${config.style}.ttf`, arrayBufferToBase64(fontData));
      doc.addFont(`${config.name}-${config.style}.ttf`, config.name, config.style);
    }
    
    // 设置默认字体
    doc.setFont('NotoSansCJKsc', 'normal');
    
    return doc;
  } catch (error) {
    console.error('字体加载失败:', error);
    throw error;
  }
};

// ArrayBuffer 转 Base64 的工具函数
const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};

export const generatePDF = async () => {
    
    try {
      const doc = await createChinesePDF();
      
      // 设置文档属性
      doc.setProperties({
        title: '中文PDF文档',
        subject: '示例文档',
        author: 'Your Name',
        keywords: '中文, PDF, jsPDF',
        creator: 'Your App'
      });

      // 添加标题
      doc.setFontSize(20);
      doc.setFont('NotoSansCJKsc', 'bold');
      doc.text('中文2', 105, 30, { align: 'center' });
      
      // 添加内容
      doc.setFontSize(12);
      doc.setFont('NotoSansCJKsc', 'normal');
      
      // 处理长文本自动换行
      const lines = doc.splitTextToSize('中文2', 180);
      doc.text(lines, 15, 60);
      
      // 添加页脚
      doc.setFontSize(10);
      doc.text('中文3', 105, 280, { align: 'center' });
      
      // 保存PDF
      doc.save('chinese-document.pdf');
      
    } catch (error) {
      console.error('生成PDF失败:', error);
      alert('生成PDF失败，请检查控制台获取详细信息。');
    } finally {
        
    }
  };