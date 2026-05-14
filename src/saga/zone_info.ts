import { call, put } from "redux-saga/effects";
import { api } from "..";
import { SagaIterator } from "redux-saga";

export function* get_zone_info(action: any): SagaIterator {
    try {
        const response = yield call(api.zoneApi.zoneRetrieve.bind(api.zoneApi))
        yield put({ type: "cncInfo/setCncZone", payload: response.data })
    } catch (error) {
        
    }
}

export function* add_zone_info(action: any): SagaIterator {
    try {
        const fn = api.zoneApi.zoneCreate.bind(api.zoneApi)
        const response = yield call(fn, action.payload)
    } catch (error) {
        
    } finally {
        const response = yield call(api.zoneApi.zoneRetrieve.bind(api.zoneApi))
        yield put({ type: "cncInfo/setCncZone", payload: response.data })
    }
}

export function* update_zone_info(action: any): SagaIterator {
    try {
        yield call(api.zoneApi.zoneUpdate.bind(api.zoneApi), action.payload)
    } catch (error) {
        
    } finally {
        const response = yield call(api.zoneApi.zoneRetrieve.bind(api.zoneApi))
        yield put({ type: "cncInfo/setCncZone", payload: response.data })
    }
}

export function* delete_zone_info(action: any): SagaIterator {
    try {
        yield call(api.zoneApi.zoneDestroy.bind(api.zoneApi), action.payload)
    } catch (error) {
        
    } finally {
        const response = yield call(api.zoneApi.zoneRetrieve.bind(api.zoneApi))
        yield put({ type: "cncInfo/setCncZone", payload: response.data })
    }
}