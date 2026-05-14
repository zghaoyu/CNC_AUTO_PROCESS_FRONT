import { SagaIterator } from "redux-saga";
import { api } from "..";
import { call, put } from "redux-saga/effects";

export function* getPermissions(action: any): SagaIterator {
    try {
        const response = yield call(api.permissionsApi.permissionsRetrieve.bind(api.permissionsApi))
        yield put({ type: "systemSetupSlice/setPermission", payload: response.data.data })
    } catch (error: any) {
        
    }
}