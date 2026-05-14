import { SagaIterator } from "redux-saga";
import { call, put } from "redux-saga/effects";
import { api } from "..";
import { downLoadFilesByIpc, downloadWithStandardMethod } from "../utils/file_download";
import { writeFile } from 'fs/promises';
export interface CNCProgramQuery {
    endTime?: string,
    limit?: number,
    page?: number,
    order_id?: string
    startTime?: string
    process_id?: string
}

export function* get_cnc_programs(action: any): SagaIterator {
    let success = true
    try {
        const query = action.payload as CNCProgramQuery

        let { endTime, limit, order_id, orderState, page, process_id, startTime }: any = query

        const response = yield call(api.cncprogramApi.cncprogramRetrieve.bind(api.cncprogramApi), endTime, limit, order_id, orderState, page, process_id, startTime)

        yield put({ type: "cncProgram/setCncProgram", payload: response.data })
    } catch (error: any) {
        success = false
    } finally {
        if (success && action.payload.showSnackBar) {
            yield put({ type: "main/setOpenSnackbar", payload: { open: true, message: action.payload.showSnackBar, type: "success" } })
        }

        yield put({ type: "main/setLoading", payload: false })
    }
}

export function* check_sub_ids(action: any): SagaIterator {
    try {
        const response = yield call(api.cncprogramApi.cncprogramExistedSubRetrieve.bind(api.cncprogramApi), action.payload.order_id, action.payload.process_id)
        yield put({ type: "cncProgram/setSubIdList", payload: response.data })
    } catch (error: any) {

    }
}

export function* get_cnc_program_orderIds(action: any): SagaIterator {
    try {
        const query = action.payload as any
        const response = yield call(api.cncprogramApi.cncprogramAllorderidRetrieve.bind(api.cncprogramApi), query.endTime, query.startTime)
        yield put({ type: "cncProgram/setProgramOrderIds", payload: response.data })
    } catch (error: any) {

    }
}

export function* add_cnc_program(action: any): SagaIterator {
    try {
        yield call(api.cncprogramApi.cncprogramCreate.bind(api.cncprogramApi), action.payload.data)
    } catch (error: any) {

    } finally {
        const query = action.payload.query as CNCProgramQuery
        let { endTime, limit, order_id, orderState, page, process_id, startTime }: any = query

        const response = yield call(api.cncprogramApi.cncprogramRetrieve.bind(api.cncprogramApi), endTime, limit, order_id, orderState, page, process_id, startTime)
        yield put({ type: "cncProgram/setCncProgram", payload: response.data })
        api.setConfig(false)
    }
}

export function* recover_cnc_program_file(action: any): SagaIterator {
    try {
        yield call(api.cncprogramApi.cncprogramPartialUpdate.bind(api.cncprogramApi), action.payload.data)
    } catch (error: any) {

    } finally {
        const query = action.payload.query as CNCProgramQuery
        let { endTime, limit, order_id, orderState, page, process_id, startTime }: any = query

        const response = yield call(api.cncprogramApi.cncprogramRetrieve.bind(api.cncprogramApi), endTime, limit, order_id, orderState, page, process_id, startTime)
        yield put({ type: "cncProgram/setCncProgram", payload: response.data })
        api.setConfig(false)
    }
}

export function* getPrcoesses(action: any): SagaIterator {
    try {
        const response = yield call(api.cncprogramApi.cncprogramProcessIdRetrieve.bind(api.cncprogramApi), action.payload)
        yield put({ type: "cncProgram/setProcessList", payload: response.data.data })
    } catch (error: any) {

    }
}

export function* updateFile(action: any): SagaIterator {
    try {
        yield call(api.cncprogramApi.cncprogramPartialUpdate.bind(api.cncprogramApi), { id: action.payload.id, tool_inf_file: action.payload.tool_inf_file })
    } catch (error: any) {

    } finally {
        const query = action.payload.query
        if (!query) return
        const response = yield call(api.cncprogramApi.cncprogramRetrieve.bind(api.cncprogramApi), query.endTime, query.limit, query.order_id, query.order_state, query.page, query.process_id, query.startTime)
        yield put({ type: "cncProgram/setCncProgram", payload: response.data })
    }
}

export function* deleteFile(action: any): SagaIterator {
    try {
        yield call(api.cncprogramApi.cncprogramDestroy.bind(api.cncprogramApi), action.payload.id)
    } catch (error: any) {

    } finally {
        const query = action.payload.query
        const response = yield call(api.cncprogramApi.cncprogramRetrieve.bind(api.cncprogramApi), query.endTime, query.limit, query.order_id, query.order_state, query.page, query.process_id, query.startTime)
        yield put({ type: "cncProgram/setCncProgram", payload: response.data })
    }
}

export function* downloadFile(action: any): SagaIterator {
    try {
        const response = yield call(api.cncprogramApi.cncprogramDownloadRetrieve.bind(api.cncprogramApi), action.payload.id, action.payload.productionOrderId)

        downLoadFilesByIpc(response.data.data.files)
        // response.data.data.files.forEach((f: any) => {
        //     const { file, file_name, mime_type } = f
        //     const byteCharacters = atob(file)
        //     const byteNumbers = new Array(byteCharacters.length)

        //     for (let i = 0; i < byteCharacters.length; i++) {
        //         byteNumbers[i] = byteCharacters.charCodeAt(i)
        //     }
        //     const byteArray = new Uint8Array(byteNumbers)
        //     const blob = new Blob([byteArray], { type: mime_type })

        //     downloadWithStandardMethod(blob, file_name)
        // })

        
    } catch (error: any) {

    }
}
