import { call, put } from "redux-saga/effects";
import { api } from "..";
import { SagaIterator } from "redux-saga";

export function* get_terminal_info(action: any): SagaIterator {
    try {
        const response = yield call(api.terminalApi.terminalRetrieve.bind(api.terminalApi), action.payload.limited, action.payload.page)
        yield put({ type: "cncInfo/setCncTerminal", payload: response.data })
    } catch (error) {
        
    }
}

export function* add_terminal_info(action: any): SagaIterator {
    try {
        yield call(api.terminalApi.terminalCreate.bind(api.terminalApi), action.payload)
    } catch (error) {
        
    } finally {
        const response = yield call(api.terminalApi.terminalRetrieve.bind(api.terminalApi))
        yield put({ type: "cncInfo/setCncTerminal", payload: response.data })
    }
}

export function* update_terminal_info(action: any): SagaIterator {
    try {
        yield call(api.terminalApi.terminalUpdate.bind(api.terminalApi), action.payload)
    } catch (error) {
        
    } finally {
        const response = yield call(api.terminalApi.terminalRetrieve.bind(api.terminalApi))
        yield put({ type: "cncInfo/setCncTerminal", payload: response.data })
    }
}

export function* delete_terminal_info(action: any): SagaIterator {
    try {
        yield call(api.terminalApi.terminalDestroy.bind(api.terminalApi), action.payload)
    } catch (error) {
        
    } finally {
        const response = yield call(api.terminalApi.terminalRetrieve.bind(api.terminalApi))
        yield put({ type: "cncInfo/setCncTerminal", payload: response.data })
    }
}