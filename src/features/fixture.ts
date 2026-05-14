import { createSlice } from "@reduxjs/toolkit"

export interface FixtureInterface {
    order_id: string;
    process_id: string;
    material_id: string;
    fixture_id: string;
    operations: null;
}

const initData: FixtureInterface[] = []
const initialFixtureType: any[] = []

const fixtureSlice = createSlice({
    name: "fixture",
    initialState: {
        data: initData,
        fixtureTypes: initialFixtureType
    },
    reducers: {
        setFixture:(state, action) => {
            state.data = action.payload
        },
        setfixtureTypes: (state, action) => {
            state.fixtureTypes = action.payload
        },
        deleteFixture:(state, action) => {
            const data_ = [...state.data]
            data_.splice(action.payload, 1)
            state.data = data_
        },
        addFixture: (state, action) => {
            const newData: FixtureInterface = {
                fixture_id: action.payload.fixture_id,
                material_id: action.payload.material_id,
                order_id: action.payload.order_id,
                process_id: action.payload.process_id,
                operations: null
            }
            const data_ = [...state.data]
            data_.splice(1, 0, newData)
            state.data = data_
        }
    }
})

export const { setFixture, deleteFixture, addFixture } = fixtureSlice.actions

export default fixtureSlice.reducer