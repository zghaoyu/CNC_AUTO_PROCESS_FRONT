import { SagaIterator } from "redux-saga";
import { api } from "..";
import { call, put } from "redux-saga/effects";
import { dateToStringYMD } from "../utils/date";

export function* get_materials(action: any): SagaIterator {
    let sucess = false
    try {
        const response = yield call(api.materialApi.materialRetrieve.bind(api.materialApi), action.payload.endTime, action.payload.startTime, action.payload.limit, action.payload.page)
        yield put({ type: "material/setMaterialData", payload: response.data })
        sucess = true
    } catch (error: any) {
        
    } finally {
        if (sucess && action.payload.showSnackBar) yield put({ type: "main/setOpenSnackbar", payload: { open: true, message: action.payload.showSnackBar, type: "success" } })
    }
}

export function* get_material_id(action: any): SagaIterator {
    try {
        const response = yield call(api.materialApi.materialGetcodeRetrieve.bind(api.materialApi), action.payload)
        yield put({ type: "material/setMaterialId", payload: response.data })
    } catch (error: any) {
        
    }
}

export function* add_materials(action: any): SagaIterator {
    try {
        yield call(api.materialApi.materialCreate.bind(api.materialApi), action.payload.data)
        
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.materialApi.materialRetrieve.bind(api.materialApi), action.payload.query.endTime, action.payload.query.startTime, action.payload.query.limit, action.payload.query.page)
        yield put({ type: "material/setMaterialData", payload: response.data })
    }
}

export function* delete_material(action: any): SagaIterator {
    try {
        yield call(api.materialApi.materialDestroy.bind(api.materialApi), action.payload.id)
    } catch (error: any) {
        
    } finally {
        const response = yield call(api.materialApi.materialRetrieve.bind(api.materialApi), action.payload.query.endTime, action.payload.query.startTime, action.payload.query.limit, action.payload.query.page)
        yield put({ type: "material/setMaterialData", payload: response.data })
    }
}