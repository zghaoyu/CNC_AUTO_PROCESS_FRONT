
import { SagaIterator } from "redux-saga";
import { call, put } from "redux-saga/effects";
import { api } from "..";

export function* get_pallet_location(action: any): SagaIterator {
    try {
        const response = yield call(api.palletLocationApi.palletLocationRetrieve.bind(api.palletLocationApi))
        yield put({ type: "palletSetup/setPalletSetupLocation", payload: response.data })
    } catch (error) {

    }
}

export function* add_pallet_location(action: any): SagaIterator {
    try {
        yield call(api.palletLocationApi.palletLocationCreate.bind(api.palletLocationApi), action.payload)
    } catch (error) {

    } finally {
        const response = yield call(api.palletLocationApi.palletLocationRetrieve.bind(api.palletLocationApi))
        yield put({ type: "palletSetup/setPalletSetupLocation", payload: response.data })
    }
}

export function* delete_pallet_location(action: any): SagaIterator {
    try {
        yield call(api.palletLocationApi.palletLocationDestroy.bind(api.palletLocationApi), action.payload)
    } catch (error) {

    } finally {
        const response = yield call(api.palletLocationApi.palletLocationRetrieve.bind(api.palletLocationApi))
        yield put({ type: "palletSetup/setPalletSetupLocation", payload: response.data })
    }
}

export function* update_pallet_location(action: any): SagaIterator {
    try {
        if (!action.payload.description) {
            yield put({ type: "main/setOpenSnackbar", payload: { open: true, message: '描述信息不能为空！', type: "error" } })
        } else {
            yield call(api.palletLocationApi.palletLocationPartialUpdate.bind(api.palletLocationApi), action.payload)
        }

    } catch (error) {

    } finally {
        const response = yield call(api.palletLocationApi.palletLocationRetrieve.bind(api.palletLocationApi))
        yield put({ type: "palletSetup/setPalletSetupLocation", payload: response.data })
    }
}
