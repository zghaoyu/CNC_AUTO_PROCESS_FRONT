import { SagaIterator } from "redux-saga";
import { call, put } from "redux-saga/effects";
import { api } from "..";

export function* get_pallet_info(action: any): SagaIterator {
    try {
        const response = yield call(api.palletTypeApi.palletTypeRetrieve.bind(api.palletTypeApi), action.payload.limit, action.payload.page)
        yield put({ type: "palletSetup/setPalletSetupType", payload: response.data })
    } catch (error) {
        
    }
}

export function* delete_pallet_info(action: any): SagaIterator {
    try {
        yield call(api.palletTypeApi.palletTypeDestroy.bind(api.palletTypeApi), action.payload.id)
    } catch (error) {
        
    } finally {
        const response = yield call(api.palletTypeApi.palletTypeRetrieve.bind(api.palletTypeApi), action.payload.limit, action.payload.page)
        yield put({ type: "palletSetup/setPalletSetupType", payload: response.data })
    }
}

export function* add_pallet_info(action: any): SagaIterator {
    try {
        yield call(api.palletTypeApi.palletTypeCreate.bind(api.palletTypeApi), action.payload.data)
    } catch (error) {
        
    } finally {
        const response = yield call(api.palletTypeApi.palletTypeRetrieve.bind(api.palletTypeApi), action.payload.limit, action.payload.page)
        yield put({ type: "palletSetup/setPalletSetupType", payload: response.data })
    }
}

export function* update_pallet_info(action: any): SagaIterator {
    try {
        yield call(api.palletTypeApi.palletTypePartialUpdate.bind(api.palletTypeApi), action.payload.data)
    } catch (error) {
        
    } finally {
        const response = yield call(api.palletTypeApi.palletTypeRetrieve.bind(api.palletTypeApi), action.payload.limit, action.payload.page)
        yield put({ type: "palletSetup/setPalletSetupType", payload: response.data })
    }
}