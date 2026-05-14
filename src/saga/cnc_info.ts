import { call, put } from "redux-saga/effects";
import { SagaIterator } from "redux-saga";
import { api } from "..";

export function* matching_cnc(action: any): SagaIterator {
    try {
        const response = yield call(api.cncInfoApi.cncInfoMachingCncNameRetrieve.bind(api.cncInfoApi), action.payload)
        // console.log(' matching_cnc response', response.data)
        yield put({ type: "cncInfo/setSelectCncOptions", payload: response.data })
    } catch (error: any) {
        
    } 
}

export function* get_cnc_names(action: any): SagaIterator {
    try {
        const response = yield call(api.cncInfoApi.cncInfoRetrieve.bind(api.cncInfoApi))
        // console.log('get_cnc_names response', response.data)
        yield put({ type: "cncInfo/setSelectCncOptions", payload: response.data })
    } catch (error: any) {
        
    } 
}

export function* get_cnc_info(action: any): SagaIterator {
    try {
        const response = yield call(api.cncInfoApi.cncInfoRetrieve.bind(api.cncInfoApi), action.payload.limit, action.payload.page)
        yield put({ type: "cncInfo/setCncInfo", payload: response.data })
    } catch (error: any) {
        
    } 
}

export function* add_cnc_info(action: any): SagaIterator {
    const { query, ...rest } = action.payload
    try {
        yield call(api.cncInfoApi.cncInfoCreate.bind(api.cncInfoApi), rest)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.cncInfoApi.cncInfoRetrieve.bind(api.cncInfoApi), query.limit, query.page)
        yield put({ type: "cncInfo/setCncInfo", payload: response.data })
    }
}

export function* update_cnc_info(action: any): SagaIterator {
    const { query, ...rest } = action.payload
    try {
        yield call(api.cncInfoApi.cncInfoPartialUpdate.bind(api.cncInfoApi), rest)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.cncInfoApi.cncInfoRetrieve.bind(api.cncInfoApi), query.limit, query.page)
        yield put({ type: "cncInfo/setCncInfo", payload: response.data })
    }
}

export function* delete_cnc_info(action: any): SagaIterator {
    const { query, ...rest } = action.payload
    try {
        yield call(api.cncInfoApi.cncInfoDestroy.bind(api.cncInfoApi), rest)
        
    } finally {
        const response = yield call(api.cncInfoApi.cncInfoRetrieve.bind(api.cncInfoApi), query.limit, query.page)
        yield put({ type: "cncInfo/setCncInfo", payload: response.data })
    }
}