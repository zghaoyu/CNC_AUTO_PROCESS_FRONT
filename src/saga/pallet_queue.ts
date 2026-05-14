import { SagaIterator } from "redux-saga";
import { api } from "..";
import { call, put } from "redux-saga/effects";


export function* get_pallet_queue(action:any):SagaIterator {
    try {
        const response = yield call(api.assemblyQueueApi.assemblyQueueRetrieve.bind(api.assemblyQueueApi), action.payload.limit, action.payload.page)
        yield put({ type: "palletQueue/setAssemblyList", payload: response.data })
    } catch (error) {
        
    }
}

export function* assembly_material_fixture(action: any):SagaIterator {
    try {
        yield call(api.assemblyInfoApi.assemblyInfoCreate.bind(api.assemblyInfoApi), action.payload) 
    } catch (error) {
        
    } finally {
        const response = yield call(api.assemblyInfoApi.assemblyInfoRetrieve.bind(api.assemblyInfoApi), action.payload.assembly_queue) 
        yield put({ type: "palletQueue/setMaterialFixtureList", payload: response.data })
    }
}

export function* update_material_fixture(action: any):SagaIterator {
    try {
        yield call(api.assemblyInfoApi.assemblyInfoPartialUpdate.bind(api.assemblyInfoApi), action.payload) 
    } catch (error) {
        
    } finally {
        const response = yield call(api.assemblyInfoApi.assemblyInfoRetrieve.bind(api.assemblyInfoApi), action.payload.assembly_queue) 
        yield put({ type: "palletQueue/setMaterialFixtureList", payload: response.data })
    }
}

export function* get_assembly_info(action: any):SagaIterator {
    try {
        const response = yield call(api.assemblyInfoApi.assemblyInfoRetrieve.bind(api.assemblyInfoApi), action.payload) 
        yield put({ type: "palletQueue/setMaterialFixtureList", payload: response.data })
    } catch (error) {
        
    } finally {

    }
}

export function* cancel_assembly_info(action: any):SagaIterator {
    try {
        yield call(api.assemblyInfoApi.assemblyInfoDestroy.bind(api.assemblyInfoApi), action.payload.delete_id)
    } catch (error) {
        
    } finally {
        const response = yield call(api.assemblyInfoApi.assemblyInfoRetrieve.bind(api.assemblyInfoApi), action.payload.query_id) 
        yield put({ type: "palletQueue/setMaterialFixtureList", payload: response.data })
    }
}