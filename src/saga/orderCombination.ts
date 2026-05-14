import { SagaIterator } from "redux-saga";
import { call, put } from "redux-saga/effects";
import { api } from "..";
import { PatchedCombinationListUpdate } from "../api/api";
import { downloadAsZip, downLoadFilesByIpc, downloadWithStandardMethod } from "../utils/file_download";

export function* get_order_combinations(action: any): SagaIterator {
    let success = true
    try {
        const response = yield call(api.combinationListApi.combinationListRetrieve.bind(api.combinationListApi), action.payload.endTime, action.payload.startTime, action.payload.cncId, action.payload.limit, action.payload.page)
        yield put({ type: "orderCombination/setOrderCombination", payload: response.data })
    } catch (error: any) {
        success = false
    } finally {
        if (success && action.payload.showSnackBar) {
            yield put({ type: "main/setOpenSnackbar", payload: { open: true, message: action.payload.showSnackBar, type: "success" } })
        }
    }
}

export function* add_order_combinations(action: any): SagaIterator {
    const queryData = action.payload.query
    try {
        yield call(api.combinationListApi.combinationListCreate.bind(api.combinationListApi), action.payload.data)

    } catch (error: any) {

    } finally {
        const response = yield call(api.productionOrderApi.productionOrderRetrieve.bind(api.productionOrderApi),
            queryData.drawingId,
            queryData.endTime,
            queryData.limit,
            queryData.material_type,
            queryData.orderId,
            queryData.page,
            queryData.startTime,
            queryData.state)
        yield put({ type: "orderSlice/setOrderList", payload: response.data })
    }
}

export function* delete_order_combinations(action: any): SagaIterator {
    const queryData = action.payload.query
    try {
        yield call(api.combinationListApi.combinationListDestroy.bind(api.combinationListApi), action.payload.data)

    } catch (error: any) {

    } finally {
        const response = yield call(api.combinationListApi.combinationListRetrieve.bind(api.combinationListApi), queryData.endTime, queryData.startTime, queryData.cncId, queryData.limit, queryData.page)
        yield put({ type: "orderCombination/setOrderCombination", payload: response.data })
    }
}

export function* update_order_combinations(action: any): SagaIterator {
    const queryData = action.payload.query
    try {
        yield call(api.combinationListApi.combinationListPartialUpdate.bind(api.combinationListApi), action.payload.data)

        // const response = yield call(api.productionOrderApi.productionOrderRetrieve.bind(api.productionOrderApi), queryData.drawingId, queryData.endTime, queryData.limit, queryData.orderId,  queryData.page, queryData.startTime)
        // yield put({ type: "orderSlice/setSelectOrderOptions", payload: response.data })
    } catch (error: any) {

    } finally {
        const response = yield call(api.combinationListApi.combinationListRetrieve.bind(api.combinationListApi), queryData.endTime, queryData.startTime, queryData.cncId, queryData.limit, queryData.page)
        yield put({ type: "orderCombination/setOrderCombination", payload: response.data })
    }
}

export function* download_combinations_file(action: any): SagaIterator {
    const queryData = action.payload.query
    try {
        const response = yield call(api.combinationListApi.combinationListDownloadRetrieve.bind(api.combinationListApi), action.payload.id, action.payload.data)

        downloadAsZip(response.data.data.files, `组合${action.payload.id}`)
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

        // yield put({ type: "main/setLoading", payload: false })
    } catch (error: any) {

    } finally {
        const response = yield call(api.combinationListApi.combinationListRetrieve.bind(api.combinationListApi), queryData.endTime, queryData.startTime, queryData.cncId, queryData.limit, queryData.page)
        yield put({ type: "orderCombination/setOrderCombination", payload: response.data })
    }
}

export function* get_combination_detail(action: any): SagaIterator {
    try {
        const response = yield call(api.combinationListApi.combinationListDetailRetrieve.bind(api.combinationListApi), action.payload)
        if (response?.data) yield put({ type: "orderCombination/setCurrentDetail", payload: response.data })
    } catch (error) {
        
    }
}

export function* update_combination_seq_id(action: any): SagaIterator {
    const queryData = action.payload.query
    const data = action.payload.data
    try {
        const response = yield call(api.combinationListApi.combinationListUpdateSeqIdPartialUpdate.bind(api.combinationListApi), data.source, data.target)
        // if (response?.data) yield put({ type: "orderCombination/setCurrentDetail", payload: response.data })
    } catch (error) {
        
    } finally {
        const response = yield call(api.combinationListApi.combinationListRetrieve.bind(api.combinationListApi), queryData.endTime, queryData.startTime, queryData.cncId, queryData.limit, queryData.page)
        yield put({ type: "orderCombination/setOrderCombination", payload: response.data })
    }
}