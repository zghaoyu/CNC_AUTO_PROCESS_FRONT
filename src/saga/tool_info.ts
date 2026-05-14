import { call, put } from "redux-saga/effects";
import { api } from "..";
import { SagaIterator } from "redux-saga";

export function* get_tools_name(action: any): SagaIterator {
    try {
        const response = yield call(api.toolsApi.toolsRetrieve.bind(api.toolsApi), action.payload.lib_id, action.payload.limit, action.payload.name, action.payload.page)
        yield put({ type: "systemSetupSlice/setSelectToolOptions", payload: response.data })
    } catch (error: any) {

    }
}

export function* get_tools_info(action: any): SagaIterator {
    let success = true
    try {
        const response = yield call(api.toolsApi.toolsRetrieve.bind(api.toolsApi), action.payload.lib_id, action.payload.limit, action.payload.name, action.payload.page, action.payload.type)
        yield put({ type: action.payload.lib_id ? "systemSetupSlice/setToolsSetup" : "systemSetupSlice/setTools", payload: response.data })
    } catch (error: any) {
        success = false
    } finally {
        if (success && action.payload.showSnackBar) {
            yield put({ type: "main/setOpenSnackbar", payload: { open: true, message: action.payload.showSnackBar, type: "success" } })
        }
    }
}

export function* add_tool_info(action: any): SagaIterator {
    try {
        yield call(api.toolsApi.toolsCreate.bind(api.toolsApi), action.payload.data)
    } catch (error: any) {

    } finally {
        const response = yield call(api.toolsApi.toolsRetrieve.bind(api.toolsApi), action.payload.query_toolLib, action.payload.limit, action.payload.name, action.payload.page)
        yield put({ type: action.payload.query_toolLib ? "systemSetupSlice/setToolsSetup" : "systemSetupSlice/setTools", payload: response.data })
    }
}

export function* update_tools_info(action: any): SagaIterator {
    try {
        yield call(api.toolsApi.toolsPartialUpdate.bind(api.toolsApi), action.payload.data)
    } catch (error: any) {

    } finally {
        const response = yield call(api.toolsApi.toolsRetrieve.bind(api.toolsApi), action.payload.query_toolLib, action.payload.limit, action.payload.name, action.payload.page)
        yield put({ type: action.payload.query_toolLib ? "systemSetupSlice/setToolsSetup" : "systemSetupSlice/setTools", payload: response.data })
    }
}

export function* delete_tool_info(action: any): SagaIterator {
    try {
        yield call(api.toolsApi.toolsDestroy.bind(api.toolsApi), action.payload.id, action.payload.libId)
    } catch (error: any) {

    } finally {
        const response = yield call(api.toolsApi.toolsRetrieve.bind(api.toolsApi), action.payload.libId, action.payload.limit, action.payload.name, action.payload.page)
        yield put({ type: action.payload.libId ? "systemSetupSlice/setToolsSetup" : "systemSetupSlice/setTools", payload: response.data })
    }
}

export function* get_tool_libs_info(action: any): SagaIterator {
    try {
        const response = yield call(api.toolLibsApi.toolLibsRetrieve.bind(api.toolsApi))
        yield put({ type: "systemSetupSlice/setToolLibsSetup", payload: response.data })
    } catch (error: any) {

    }
}

export function* update_tool_libs_info(action: any): SagaIterator {
    try {
        yield call(api.toolLibsApi.toolLibsPartialUpdate.bind(api.toolsApi), action.payload)
    } catch (error: any) {

    }
}

export function* add_tool_lib_info(action: any): SagaIterator {
    try {
        yield call(api.toolLibsApi.toolLibsCreate.bind(api.toolsApi), action.payload.data)
    } catch (error: any) {

    } finally {
        const response = yield call(api.toolLibsApi.toolLibsRetrieve.bind(api.toolsApi), action.payload.query)
        yield put({ type: "systemSetupSlice/setToolLibsSetup", payload: response.data })
    }
}

export function* delete_tool_lib_info(action: any): SagaIterator {
    try {
        yield call(api.toolLibsApi.toolLibsDestroy.bind(api.toolsApi), action.payload.data)
    } catch (error: any) {

    } finally {
        const response = yield call(api.toolLibsApi.toolLibsRetrieve.bind(api.toolsApi), action.payload.query)
        yield put({ type: "systemSetupSlice/setToolLibsSetup", payload: response.data })
    }
}