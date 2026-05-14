import { SagaIterator } from "redux-saga";
import { call, put } from "redux-saga/effects";
import { api } from "..";
import { UsergroupSerializer } from "../api/api";


export function* get_usergroups(action: any): SagaIterator {
    try {
        const response = yield call(api.usergroupsApi.usergroupsRetrieve.bind(api.usergroupsApi))
        yield put({ type: "systemSetupSlice/setUsergroup", payload: response.data })
    } catch (error:  any) {
        
    }
}

export function* add_usergroups(action: any): SagaIterator {
    try {
        const data: UsergroupSerializer = action.payload
        yield call(api.usergroupsApi.usergroupsCreate.bind(api.usergroupsApi), data)
    } catch (error:  any) {
        
    } finally {
        const response = yield call(api.usergroupsApi.usergroupsRetrieve.bind(api.usergroupsApi))
        yield put({ type: "systemSetupSlice/setUsergroup", payload: response.data })
    }
}

export function* changeUserGroupPermission(action: any): SagaIterator {
    try {
        yield call(api.usergroupsApi.usergroupsPartialUpdate.bind(api.usergroupsApi), action.payload)
    } catch (error: any) {
        
    }
}

export function* deleteUserGroup(action: any): SagaIterator {
    try {
        yield call(api.usergroupsApi.usergroupsDestroy.bind(api.usergroupsApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.usergroupsApi.usergroupsRetrieve.bind(api.usergroupsApi))
        yield put({ type: "systemSetupSlice/setUsergroup", payload: response.data })
    }
}