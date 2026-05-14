import { call, put } from "redux-saga/effects";
import { api } from "..";
import { SagaIterator } from "redux-saga";
import { dateToStringYMD } from "../utils/date";

function openMultiplePDFsSideBySide(files: any, maxPerRow = 1, pageTitle = '装夹pdf') {
    if (!files || files.length === 0) return;

    // 创建Blob URL
    const pdfUrls = files.map((file: any) => {
        const byteString = atob(file.file);
        const bytes = new Uint8Array(byteString.length);
        for (let i = 0; i < byteString.length; i++) {
            bytes[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: "application/pdf" });
        return {
            url: URL.createObjectURL(blob),
            name: file.file_name || `Document ${files.indexOf(file) + 1}`
        };
    });

    // 计算布局
    const rows = Math.ceil(pdfUrls.length / maxPerRow);
    const iframeHeight = `calc(100vh - 100px - ${rows * 40}px)`; // 减去标题和页脚高度

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${pageTitle}</title>
            <style>
                body {
                    margin: 0;
                    padding: 20px;
                    font-family: Arial, sans-serif;
                    background: #f0f0f0;
                }
                
                .header {
                    text-align: center;
                    margin-bottom: 20px;
                    padding: 15px;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                
                .pdf-grid {
                    display: grid;
                    grid-template-columns: repeat(${maxPerRow}, 1fr);
                    height: ${iframeHeight};
                }
                
                .pdf-item {
                    background: white;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
                    display: flex;
                    flex-direction: column;
                    height: ${files.length === 1 ? '100%' : '500px'};
                    margin-bottom: 20px;
                }
                
                .pdf-title {
                    padding: 10px;
                    background: #1890ff;
                    color: white;
                    font-size: 14px;
                    text-align: center;
                    font-weight: bold;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                
                iframe {
                    flex: 1;
                    border: none;
                    width: 100%;
                    height: 100%;
                }
                
                @media (max-width: 1200px) {
                    .pdf-grid {
                        grid-template-columns: repeat(${Math.min(maxPerRow, 2)}, 1fr);
                    }
                }
                
                @media (max-width: 768px) {
                    .pdf-grid {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        </head>
        <body>
            <div class="pdf-grid">
                ${pdfUrls.map((pdf: any, index: number) => `
                    <div class="pdf-item">
                        <div class="pdf-title" title="${pdf.name}">${pdf.name}</div>
                        <iframe src="${pdf.url}"></iframe>
                    </div>
                `).join('')}
            </div>
            
            <script>
                window.addEventListener('beforeunload', () => {
                    ${pdfUrls.map((pdf: any) => `URL.revokeObjectURL('${pdf.url}');`).join('\n')}
                });
            </script>
        </body>
        </html>
    `;

    const htmlBlob = new Blob([htmlContent], { type: 'text/html' });
    const htmlUrl = URL.createObjectURL(htmlBlob);
    window.open(htmlUrl, '_blank');

    return () => {
        pdfUrls.forEach((pdf: any) => URL.revokeObjectURL(pdf.url));
        URL.revokeObjectURL(htmlUrl);
    };
}

export function* getMaterialType (action: any): SagaIterator {
    try {
        const response  = yield call(api.productionOrderApi.productionOrderMaterialListRetrieve.bind(api.productionOrderApi))
        yield put({ type: "orderSlice/setMaterialList", payload: response.data })
    } catch (error) {
        
    }
}

export function* matchinOrderNames(action: any): SagaIterator {
    try {
        const response = yield call(api.productionOrderApi.productionOrderMatchingOrderRetrieve.bind(api.productionOrderApi), action.payload)
        yield put({ type: "orderSlice/setSelectOrderOptions", payload: response.data })
    } catch (error: any) {

    }
}

export function* getOrderNames(action: any): SagaIterator {
    try {
        const response = yield call(api.productionOrderApi.productionOrderRetrieve.bind(api.productionOrderApi), action.payload.drawingId, action.payload.endTime, action.payload.limit ,action.payload.orderId, action.payload.page, action.payload.startTime )
        yield put({ type: "orderSlice/setSelectOrderOptions", payload: response.data })
    } catch (error: any) {

    }
}

export function* get_unprocess_ids(action: any): SagaIterator {
    try {
        const response = yield call(api.productionOrderApi.productionOrderUnprocessOpseqRetrieve.bind(api.productionOrderApi), action.payload)
        yield put({ type: "cncProgram/setProcessList", payload: response.data })
    } catch (error: any) {

    }
}

export function* get_allprocess_ids(action: any): SagaIterator {
    try {
        const response = yield call(api.productionOrderApi.productionOrderAllProcessOpseqRetrieve.bind(api.productionOrderApi), action.payload)
        yield put({ type: "production/setAllProcessList", payload: response.data })
    } catch (error: any) {

    }
}

export function* getOrder(action: any): SagaIterator {
    let success = true
    try {
        const response = yield call(api.productionOrderApi.productionOrderRetrieve.bind(api.productionOrderApi),
            action.payload.drawingId,
            action.payload.endTime,
            action.payload.limit,
            action.payload.material_type,
            action.payload.orderId,
            action.payload.page,
            action.payload.startTime,
            action.payload.state)
        yield put({ type: "orderSlice/setOrderList", payload: response.data })
    } catch (error: any) {
        success = false
    } finally {
        if (success && action.payload.showSnackBar) {
            yield put({ type: "main/setOpenSnackbar", payload: { open: true, message: action.payload.showSnackBar, type: "success" } })
        }
    }
}

export function* add_order(action: any): SagaIterator {
    const queryData = action.payload.query
    try {
        yield call(api.productionOrderApi.productionOrderCreate.bind(api.productionOrderApi), action.payload.data)
    } catch (error: any) {

    } finally {
        // const response = yield call(api.productionOrderApi.productionOrderRetrieve.bind(api.productionOrderApi), queryData.drawing_id, queryData.endTime, queryData.limit, queryData.order_id, queryData.page, queryData.startTime)
        // yield put({ type: "orderSlice/setOrderList", payload: response.data })
        // api.setConfig(false)
    }
}

export function* delete_order(action: any): SagaIterator {
    const queryData = action.payload.query
    try {
        yield call(api.productionOrderApi.productionOrderDestroy.bind(api.productionOrderApi), action.payload.data)
    } catch (error: any) {

    } finally {
        // const response = yield call(api.productionOrderApi.productionOrderRetrieve.bind(api.productionOrderApi), queryData.drawing_id, queryData.endTime, queryData.limit, queryData.order_id, queryData.page, queryData.startTime)
        // yield put({ type: "orderSlice/setOrderList", payload: response.data })
    }
}

export function* get_pdf_file(action: any): SagaIterator {
    try {
        const response = yield call(api.productionOrderApi.productionOrderDrawingfileRetrieve.bind(api.productionOrderApi), action.payload.drawing_id, action.payload.order_id)

        const file = response.data.data?.files?.[0]

        const byteString = atob(file.file); // 解码 Base64
        const bytes = new Uint8Array(byteString.length);
        for (let i = 0; i < byteString.length; i++) {
            bytes[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        // window.open(url, file.file_name);

        // 2. 构建 HTML 内容，设置 title 并嵌入 PDF
        const htmlContent = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                    <title>${file.file_name || 'Document'}</title>
                    <style>
                        body, html, iframe {
                        margin: 0;
                        padding: 0;
                        height: 100%;
                        width: 100%;
                        border: none;
                        }
                    </style>
                    </head>
                    <body>
                    <iframe src="${url}" width="100%" height="100%"></iframe>
                    </body>
                    </html>
                    `;

        // 3. 创建 Blob 并打开
        const htmlBlob = new Blob([htmlContent], { type: 'text/html' });
        const htmlUrl = URL.createObjectURL(htmlBlob);

        // 打开新标签页
        const newWindow = window.open(htmlUrl, '_blank');

        // 可选：监听关闭以释放 URL（避免内存泄漏）
        if (newWindow) {
            newWindow.addEventListener('beforeunload', () => {
                URL.revokeObjectURL(url);
                URL.revokeObjectURL(htmlUrl);
            });
        }
    } catch (error: any) {

    }
}

export function* getFixturePic(action: any): SagaIterator {
    try {
        const response = yield call(api.cncprogramApi.cncprogramFixturePicRetrieve.bind(api.cncprogramApi), action.payload)
        openMultiplePDFsSideBySide(response?.data?.data?.files, 1)
    } catch (error) {
        
    }
}