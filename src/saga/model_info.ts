import { call, put } from "redux-saga/effects";
import { api } from "..";
import { SagaIterator } from "redux-saga";

export function* get_model_info(action: any): SagaIterator {
    try {
        const response = yield call(api.modelApi.modelRetrieve.bind(api.modelApi), action.payload.limited, action.payload.page)
        yield put({ type: 'cncInfo/setCncModel', payload: response.data })
    } catch (error: any) {
        
    }
}

export function* add_model_info(action: any): SagaIterator {
    try {
        yield call(api.modelApi.modelCreate.bind(api.modelApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.modelApi.modelRetrieve.bind(api.modelApi), action.payload.limited, action.payload.page)
        yield put({ type: 'cncInfo/setCncModel', payload: response.data })
    }
}

export function* update_model_info(action: any): SagaIterator {
    try {
        yield call(api.modelApi.modelPartialUpdate.bind(api.modelApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.modelApi.modelRetrieve.bind(api.modelApi), action.payload.limited, action.payload.page)
        yield put({ type: 'cncInfo/setCncModel', payload: response.data })
    }
}

export function* delete_model_info(action: any): SagaIterator {
    try {
        yield call(api.modelApi.modelDestroy.bind(api.modelApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.modelApi.modelRetrieve.bind(api.modelApi), action.payload.limited, action.payload.page)
        yield put({ type: 'cncInfo/setCncModel', payload: response.data })
    }
}