// utils/pdfGenerator.ts
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface PDFData {
  title: string;
  content: string;
  tableData?: Array<Record<string, any>>;
}

interface PDFOptions {
  filename?: string;
  scale?: number;
  pageHeight?: number;
}

interface ScrollPDFOptions {
  filename?: string;
  scale?: number;
  pageHeight?: number;
  delay?: number; // 滚动后等待时间
}


export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface PDFConfig {
  cnc: string;
  title: string;
  filename: string;
  tableData: TableData;
}

export const generatePDF = async (element: HTMLElement, filename: string = 'document.pdf') => {
  try {
    const canvas = await html2canvas(element, {
      scale: 2, // 提高分辨率
      useCORS: true,
      allowTaint: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4宽度
    const pageHeight = 295; // A4高度
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // 多页处理
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('PDF生成失败:', error);
    throw error;
  }
};

export const generatePDFFromData = (data: PDFData, filename: string = 'document.pdf') => {
  const pdf = new jsPDF();

  // 设置字体
  pdf.setFont('helvetica');
  pdf.setFontSize(20);

  // 添加标题
  pdf.text(data.title, 20, 20);

  // 添加内容
  pdf.setFontSize(12);
  const splitText = pdf.splitTextToSize(data.content, 170);
  pdf.text(splitText, 20, 40);

  // 添加表格（简单示例）
  if (data.tableData && data.tableData.length > 0) {
    let yPosition = 80;
    data.tableData.forEach((row, index) => {
      if (yPosition > 270) { // 换页检查
        pdf.addPage();
        yPosition = 20;
      }
      pdf.text(JSON.stringify(row), 20, yPosition);
      yPosition += 10;
    });
  }

  pdf.save(filename);
};

export const generateMultiPagePDF = async (
  element: HTMLElement,
  options: PDFOptions = {}
) => {
  const {
    filename = 'document.pdf',
    scale = 2,
    pageHeight = 295 // A4高度(mm)
  } = options;

  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = 210; // A4宽度(mm)

    // 获取元素的实际高度
    const elementHeight = element.scrollHeight;
    const totalPages = Math.ceil((elementHeight * scale) / (pageHeight * scale / 0.3528));

    for (let i = 0; i < totalPages; i++) {
      if (i > 0) {
        pdf.addPage();
      }

      const canvas = await html2canvas(element, {
        scale,
        useCORS: true,
        windowHeight: element.scrollHeight,
        scrollY: -window.scrollY,
        // 截取当前页面的内容
        y: i * (pageHeight * scale / 0.3528),
        height: Math.min(elementHeight - (i * (pageHeight * scale / 0.3528)), pageHeight * scale / 0.3528),
        width: element.scrollWidth,
      });

      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight);
    }

    pdf.save(filename);
  } catch (error) {
    console.error('PDF生成失败:', error);
    throw error;
  }
};

export const generateScrollPDF = async (
  element: HTMLElement,
  options: ScrollPDFOptions = {}
) => {
  const {
    filename = 'document.pdf',
    scale = 2,
    pageHeight = 295, // A4高度(mm)
    delay = 100
  } = options;

  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = 210; // A4宽度(mm)

  // 保存原始滚动位置
  const originalScrollTop = element.scrollTop;
  const originalScrollLeft = element.scrollLeft;

  try {
    // 重置滚动位置
    element.scrollTop = 0;
    element.scrollLeft = 0;

    const totalHeight = element.scrollHeight;
    const viewportHeight = element.clientHeight;
    const totalPages = Math.ceil(totalHeight / viewportHeight);

    for (let page = 0; page < totalPages; page++) {
      if (page > 0) {
        pdf.addPage();
      }

      // 滚动到当前页的位置
      const scrollTop = page * viewportHeight;
      element.scrollTop = scrollTop;

      // 等待滚动完成
      await new Promise(resolve => setTimeout(resolve, delay));

      const canvas = await html2canvas(element, {
        scale,
        useCORS: true,
        scrollX: 0,
        scrollY: -scrollTop, // 重要：补偿滚动位置
        windowWidth: element.scrollWidth,
        windowHeight: viewportHeight,
        width: element.scrollWidth,
        height: viewportHeight,
      });

      const imgData = canvas.toDataURL('image/png');

      // 计算图片在PDF中的高度（保持宽高比）
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    }

    pdf.save(filename);

  } catch (error) {
    console.error('滚动PDF生成失败:', error);
    throw error;
  } finally {
    // 恢复原始滚动位置
    element.scrollTop = originalScrollTop;
    element.scrollLeft = originalScrollLeft;
  }
};

// utils/fontLoader.ts
export const loadChineseFont = async (): Promise<string> => {
  // 这里需要将字体文件转换为 base64
  // 或者使用 CDN 上的字体文件
  const fontUrl = '/fonts/NotoSansCJK-Regular.ttc'; // 黑体

  const response = await fetch(fontUrl);
  const fontBlob = await response.blob();

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.readAsDataURL(fontBlob);
  });
};

export const generateDirectPDF = async (config: PDFConfig) => {
  const { title, filename, tableData } = config;

  const fontUrl = `\${process.env.PUBLIC_URL}/fonts/chinese-font.ttf\}`;

  const pdf = new jsPDF('p', 'mm', 'a4')


  try {
    const response = await fetch(fontUrl);
    const fontData = await response.arrayBuffer();

    // 注册字体
    pdf.addFileToVFS('chinese-font.ttf', JSON.stringify(fontData))
    pdf.addFont('chinese-font.ttf', 'ChineseFont', 'normal');
    pdf.setFont('ChineseFont');

    // pdf.addFont('NotoSansCJK-Regular.ttc', "NotoSansCJK", "normal")
    // pdf.setFont("NotoSansCJK")
    pdf.setFont('helvetica');

    let yPosition = 20;

    // 添加标题
    pdf.setFontSize(12);
    pdf.text(`${title} CNC 名称: ${config.cnc}`, 5, yPosition);
    yPosition += 15;

    // 添加表格
    pdf.setFontSize(8);

    // 表头
    tableData.headers.forEach((header, index) => {
      pdf.setFillColor('#efefef');
      pdf.rect(5 + index * 28.5, yPosition, 28.5, 10, 'F');
      // pdf.getStyle
      pdf.text(header, 7 + index * 28.5, yPosition + 6);
    });

    yPosition += 10;

    // 表格内容
    tableData.rows.forEach((row) => {
      row.forEach((cell, cellIndex) => {
        pdf.text(cell, 7 + cellIndex * 28.5, yPosition + 7);
      });
      yPosition += 10;

      // 分页检查
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }
    });

    // 添加页脚
    const pageCount = pdf.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.text(
        `page ${i} , total ${pageCount} `,
        20,
        290
      );
    }

    pdf.save(filename);

    // // 添加中文文本
    // pdf.text('这是一段中文文本', 10, 10);

    // // 保存PDF
    // pdf.save('chinese-document.pdf');
  } catch (error) {
    console.error('加载字体失败:', error);
  }
};