import { SagaIterator } from "redux-saga";
import { api } from "..";
import { call, put } from "redux-saga/effects";
import { dateToStringYMD } from "../utils/date";

const searchOption = {
    endTime: dateToStringYMD(new Date()),
    limit: 18,
    page: 1,
    startTime: dateToStringYMD(new Date(new Date().getTime() - 30 * 7 * 24 * 60 * 60 * 1000))
}

export function* login(action: any): SagaIterator {
    try {
        const response = yield call(api.apiApi.apiTokenCreate.bind(api.usersApi), action.payload.userInfo)
        if (response) {
            sessionStorage.setItem('token', `${response.data.data.access}`)
            sessionStorage.setItem('refresh', `${response.data.data.refresh}`)
            sessionStorage.setItem('user', JSON.stringify(response.data.data.user))
            action.payload.navigate("/")
        }
    } catch (error: any) {
        
    }
}

export function* get_users(action: any): SagaIterator {
    try {
        const response = yield call(api.usersApi.usersRetrieve.bind(api.usersApi), action.payload.endTime, action.payload.limit, action.payload.page, action.payload.startTime)
        yield put({ type: "systemSetupSlice/setPersonalSetup", payload: response.data.data.results })
    } catch (error: any) {
        
    }
}

export function* add_user(action: any): SagaIterator {
    try {
        yield call(api.usersApi.usersCreate.bind(api.usersApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.usersApi.usersRetrieve.bind(api.usersApi), searchOption.endTime, searchOption.limit, searchOption.page, searchOption.startTime)
        yield put({ type: "systemSetupSlice/setPersonalSetup", payload: response.data.data.results })
    }
}

export function* update_user(action: any): SagaIterator {
    try {
        const response = yield call(api.usersApi.usersPartialUpdate.bind(api.usersApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.usersApi.usersRetrieve.bind(api.usersApi), searchOption.endTime, searchOption.limit, searchOption.page, searchOption.startTime)
        yield put({ type: "systemSetupSlice/setPersonalSetup", payload: response.data.data.results })
    }
}

export function* delete_user(action: any): SagaIterator {
    try {
        const response = yield call(api.usersApi.usersDestroy.bind(api.usersApi), action.payload)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.usersApi.usersRetrieve.bind(api.usersApi), searchOption.endTime, searchOption.limit, searchOption.page, searchOption.startTime)
        yield put({ type: "systemSetupSlice/setPersonalSetup", payload: response.data.data.results })
    }
}


