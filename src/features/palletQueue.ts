import { createSlice } from "@reduxjs/toolkit";
import { dateToStringYMDHMS } from "../utils/date";

interface OrderInfo {
    order_id: string;
    process_id: string;
    number: number;
}

export interface AssemblyData {
    id: number;
    cnc_info: any;
    cnc_task: any;
    materials: any[];
    time: string;
    order_info: OrderInfo[];
    pallet_location: any;
    state: string
}

export interface FixtureInfo {
    order_id: string;
    process_id: string;
    material_id: string;
    fixture_id: string;
    slot_index: number;
    sub_id: number;
    files: File[];
}

const initAssemblyList: AssemblyData[] = []
const initialMaterialFixtureList: any[] = []
const initialFixtureInfo: FixtureInfo = {
    order_id: "",
    process_id: "",
    material_id: "",
    fixture_id: "",
    files: [],
    slot_index: 1,
    sub_id: 1
}

const initAssemblyData: AssemblyData = {
    id: 0,
    cnc_info: undefined,
    cnc_task: undefined,
    materials: [],
    time: "",
    order_info: [],
    pallet_location: undefined,
    state: ""
}

const palletQueueSlice = createSlice({
    name: "palletQueue",
    initialState: {
        assemblyMode: false,
        assemblydata: initAssemblyData,
        assemblyList: initAssemblyList,
        materialFixtureList: initialMaterialFixtureList,
        pageInfo: {
            page: 1,
            pageLimited: 9,
            pageCount: 1,
            queryStartTime: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
            queryEndTime: new Date()
        },
        fixtureInfo: initialFixtureInfo
    },
    reducers: {
        setAssemblyState: (state, action) => {
            state.assemblyMode = action.payload
        },
        setAssemblyList: (state, action) => {
            state.assemblyList = action.payload.data.results
        },
        setAssemblyData: (state, action) => {
            state.assemblydata = action.payload
        },
        setMaterialFixtureList: (state, action) => {
            state.materialFixtureList = action.payload.data
        },
        setAssemblyQueryStartTime: (state, action) => {
            state.pageInfo.queryStartTime = action.payload
        },
        setAssemblyQueryEndTime: (state, action) => {
            state.pageInfo.queryEndTime = action.payload
        },
        setAssemblyPage: (state, action) => {
            state.pageInfo.page = action.payload
        },
        setFixtureInfo: (state, action) => {
            const data = { ...state.fixtureInfo }
            if (!action.payload.message) {
                state.fixtureInfo = { ...data, ...action.payload }
            }

        },
        changeFixtureInfo: (state, action) => {
            state.fixtureInfo = { ...state.fixtureInfo, ...action.payload }
        }
    }
})

export const { setAssemblyState, setAssemblyData, setAssemblyQueryStartTime, setAssemblyQueryEndTime, setAssemblyPage, setFixtureInfo, changeFixtureInfo } = palletQueueSlice.actions

export default palletQueueSlice.reducer