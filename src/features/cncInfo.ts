import { createSlice } from "@reduxjs/toolkit";
import { ModelSerializer, TerminalSerializer, ZoneSerializer } from "../api/api";

export interface CncInfoInterface {
    id: any;
    name: string;
    max_tool_count: number;
    model: string;
    manufacturer: string;
    zone: string;
    terminal: string;
    tool_list: any;
    tool_lib: any;
    schedule_enable: boolean;
    state: string;
    operations: null;
}

export interface CncModelInterface {
    id: any,
    manufacturer: string;
    model: string;
    description: string;
    operations: null;
}

export interface CncTerminalnterface {
    id: string;
    description: string;
    operations: null;
}

export interface CncZoneinterface {
    name: string;
    description: string;
    operations: null;
}

const initalCncInfo: CncInfoInterface[] = []
const initModelData: CncModelInterface[] = []
const initTerminalData: CncTerminalnterface[] = []
const initZoneData: CncZoneinterface[] = []
const initialSelectCncOptions: any[] = []

const cncInfoSlice = createSlice({
    name: "cncInfo",
    initialState: {
        pageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
        },
        cncInfo: initalCncInfo,
        modelData: initModelData,
        terminalData: initTerminalData,
        zoneData: initZoneData,
        selectCncOptions: initialSelectCncOptions
    },
    reducers: {
        setCncInfo: (state, action) => {
            state.cncInfo = action.payload.data.results
            if (action.payload.data.count) state.pageInfo.pageCount = Math.ceil(action.payload.data.count / state.pageInfo.pageLimited)
        },
        setSelectCncOptions: (state, action) => {
            const list = action.payload.data.results || action.payload.data
            state.selectCncOptions =  list.map((t: any) => { return { name: t.name, id: t.id } })
            // console.log('setSelectCncOptions state.selectCncOptions', state.selectCncOptions)
        },
        setCncModel: (state, action) => {
            const list: CncModelInterface[] = []
            action.payload.data.results.forEach((d: ModelSerializer) => {
                list.push({
                    id: d.id,
                    manufacturer: d.manufacturer,
                    model: d.model,
                    description: d.description,
                    operations: null
                })
            })
            state.modelData = list
        },
        setCncTerminal: (state, action) => {
            const list: CncTerminalnterface[] = []
            action.payload.data.results.forEach((d: TerminalSerializer) => {
                list.push({ ...d, operations: null })
            })
            state.terminalData = list
        },
        setCncZone: (state, action) => {
            const list: CncZoneinterface[] = []
            action.payload.data.results.forEach((d: ZoneSerializer) => {
                list.push({ ...d, operations: null })
            })
            state.zoneData = list
        },
        changeCncInfo: (state, action) => {
            const list = [...state.cncInfo]
            const index = state.cncInfo.findIndex(l => l.name === action.payload.old_value.name)
            if (action.payload.value === '区域') {
                const data = {
                    ...state.cncInfo[index],
                    zone: action.payload.new_value
                }
                list.splice(index, 1, data)
            }

            if (action.payload.value === 'CNC型号') {
                const data = {
                    ...state.cncInfo[index],
                    manufacturer: action.payload.new_value.split('-')[0],
                    model: action.payload.new_value.split('-')[1]
                }
                
                list.splice(index, 1, data)
            }

            if (action.payload.value === '终端ID') {
                const data = {
                    ...state.cncInfo[index],
                    terminal: action.payload.new_value
                }
                list.splice(index, 1, data)
            }

            if (action.payload.value === '最大刀数') {
                const data = {
                    ...state.cncInfo[index],
                    max_tool_count: action.payload.new_value
                }
                
                list.splice(index, 1, data)
            }

            if (action.payload.value === '刀具库') {
                const data = {
                    ...state.cncInfo[index],
                    tool_lib: { ...state.cncInfo[index].tool_lib, name: action.payload.new_value }
                }
                list.splice(index, 1, data)
            }

            state.cncInfo = list
        },
        changeModelData: (state, action) => {
            const list = [...state.modelData]
            const index: any = state.modelData.findIndex(m => m.manufacturer === action.payload.old_value.manufacturer && m.model === action.payload.old_value.model)
            if (index !== undefined) {
                list.splice(index, 1, { ...state.modelData[index], description: action.payload.new_value })
                state.modelData = list
            }
        },
        changeZoneDate: (state, action) => {
            const list = [...state.zoneData]
            const index: any = state.zoneData.findIndex(z => z.name === action.payload.old_value.name)
            if (index !== undefined) {
                list.splice(index, 1, { ...state.zoneData[index], description: action.payload.new_value })
                state.zoneData = list
            }
        },
        changeTerminalDate: (state, action) => {
            const list = [...state.terminalData]
            const index: any = state.terminalData.findIndex(z => z.id === action.payload.old_value.id)
            if (index !== undefined) {
                list.splice(index, 1, { ...state.terminalData[index], description: action.payload.new_value })
                state.terminalData = list
            }
        },
        setCncPage: (state, action) => {
            state.pageInfo.page = action.payload;
        }
    }
})

export const {
    setCncInfo,
    setCncModel,
    setCncTerminal,
    setCncZone,
    changeCncInfo,
    changeModelData,
    changeZoneDate,
    changeTerminalDate,
    setCncPage
} = cncInfoSlice.actions

export default cncInfoSlice.reducer