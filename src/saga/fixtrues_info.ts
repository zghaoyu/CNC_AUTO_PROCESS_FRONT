import { SagaIterator } from "redux-saga";
import { call, put } from "redux-saga/effects";
import { api } from "..";

export function* get_fixtures (action: any):SagaIterator {
    try {
        const response = yield call(api.fixtureApi.fixtureRetrieve.bind(api.fixtureApi), action.payload.endTime, action.payload.startTime, action.payload.limit, action.payload.page)
        yield put({ type: 'systemSetupSlice/setFixtureSetup', payload: response.data })
    } catch (error) {
        
    }
}

export function* add_fixture (action: any):SagaIterator {
    try {
        yield call(api.fixtureApi.fixtureCreate.bind(api.fixtureApi), action.payload.data)
    } catch (error) {
        
    } finally {
        const response = yield call(api.fixtureApi.fixtureRetrieve.bind(api.fixtureApi), action.payload.query.endTime, action.payload.query.startTime, action.payload.query.limit, action.payload.query.page)
        yield put({ type: 'systemSetupSlice/setFixtureSetup', payload: response.data })
    }
}

export function* delete_fixture (action: any):SagaIterator {
    try {
        yield call(api.fixtureApi.fixtureDestroy.bind(api.fixtureApi), action.payload.id)
    } catch (error) {
        
    } finally {
        const response = yield call(api.fixtureApi.fixtureRetrieve.bind(api.fixtureApi), action.payload.query.endTime, action.payload.query.startTime, action.payload.query.limit, action.payload.query.page)
        yield put({ type: 'systemSetupSlice/setFixtureSetup', payload: response.data })
    }
}

export function* get_fixture_types (action: any):SagaIterator {
    try {
        const response = yield call(api.fixtureTypeApi.fixtureTypeRetrieve.bind(api.fixtureApi))
        yield put({ type: 'systemSetupSlice/setfixtureTypes', payload: response.data })
    } catch (error) {
        
    }
}