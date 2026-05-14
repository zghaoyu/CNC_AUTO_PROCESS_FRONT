import { call, put } from "redux-saga/effects";
import { SagaIterator } from "redux-saga";
import { api } from "..";

export function* get_rule(action: any): SagaIterator {
    try {
        const response = yield call(api.toolParameterConfigApi.toolParameterConfigRetrieve.bind(api.toolParameterConfigApi), action.payload.limit, action.payload.page)
        yield put({ type: "rule/setRules", payload: response.data })
    } catch (error: any) {
        
    } 
}

export function* add_rule(action: any): SagaIterator {
    const { query, data } = action.payload
    try {
        yield call(api.toolParameterConfigApi.toolParameterConfigCreate.bind(api.toolParameterConfigApi), data)
    } catch (error: any) {
    } finally {
        
    }
}

export function* update_rule(action: any): SagaIterator {
    const { query, data } = action.payload
    try {
        yield call(api.toolParameterConfigApi.toolParameterConfigUpdate.bind(api.toolParameterConfigApi), data)
    } catch (error: any) {
        
    } finally {
        
    }
}

export function* delete_rule(action: any): SagaIterator {
    const { query, id } = action.payload
    try {
        yield call(api.toolParameterConfigApi.toolParameterConfigDestroy.bind(api.toolParameterConfigApi), id)
        
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.toolParameterConfigApi.toolParameterConfigRetrieve.bind(api.toolParameterConfigApi), query.limit, query.page)
        yield put({ type: "rule/setRules", payload: response.data })
    }
}