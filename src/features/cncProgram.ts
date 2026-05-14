import { createSlice } from "@reduxjs/toolkit";

export interface CncProgramInterface {
    id: string;
    order_id: string;
    process_id: string;
    sub_id: number;
    tool_list: any[];
    tool_inf_file_path: any[];
    cycle_time: number;
    create_time: string;
    creator: string;
    operations: null;
    drawing_id: string;
}

const initialCncProgram: CncProgramInterface[] = []
const initialProcessList: any[] = []
const initialToolDetailList: any[] = []

const cncProgramSlice = createSlice({
    name: "cncProgram",
    initialState: {
        pageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
            queryStartTime: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
            queryEndTime: new Date()
        },
        programOrderIds: [],
        cncProgram: initialCncProgram,
        processList: initialProcessList,
        filterOrder: '全部',
        filterProcess: '全部',
        filterState: "全部",
        toolDetailList: initialToolDetailList,
        subIdList: []
    },
    reducers: {
        setCncProgram: (state, action) => {
            if (!action.payload.data) {
                state.cncProgram = []
                return
            }
            
            if (action.payload.data.count) state.pageInfo.pageCount = Math.ceil(action.payload.data.count / state.pageInfo.pageLimited)
            const list: CncProgramInterface[] = []
        
            if (!action.payload.data.results) {
                state.cncProgram = []
                return
            }
            
            action.payload.data.results.forEach((d: any) => {
                const data = {
                    id: d.cncprogram_info.id,
                    order_id: d.cncprogram_info.order_id,
                    process_id: d.cncprogram_info.process_id,
                    sub_id: d.cncprogram_info.sub_id,
                    drawing_id: d.cncprogram_info.drawing_id,
                    // tool_inf_file_path: d.cncprogram_info.tool_inf_file_path,
                    tool_inf_file_path: [],
                    tool_list: d.tool_list,
                    cycle_time: d.cncprogram_info.cycle_time,
                    create_time: d.cncprogram_info.create_time,
                    creator: d.cncprogram_info.creator,
                    operations: null
                }

                list.push(data)
            })

            state.cncProgram = list
        },
        setProgramOrderIds: (state, action) => {
            state.programOrderIds = action.payload.data
        },
        setProcessList: (state, action) => {
            if (action.payload === undefined || typeof action.payload === "string") {
                state.processList = []
            } else {
                let list = []
                list = action.payload.data || action.payload
                state.processList = list.map((d: any) => d.op_code ? `${d.op_id}(${d.op_code || "暂无"})` : d)
            }
        },
        deleteCncProgram: (state, action) => {
            const list = [...state.cncProgram]
            list.filter(l => l.order_id === action.payload.prder_id && l.process_id === action.payload.process_id)
            state.cncProgram = list
        },
        setProgramPage: (state, action) => {
            state.pageInfo.page = action.payload
        },
        setFilterOrderId: (state, action) => {
            state.filterOrder = action.payload
        },
        setFilterProcessId: (state, action) => {
            state.filterProcess = action.payload
        },
        setFilterState: (state, action) => {
            state.filterState = action.payload
        },
        setToolDetailList: (state, action) => {
            state.toolDetailList = action.payload
        },
        setSubIdList: (state, action) => {
            state.subIdList = action.payload.data
            // console.log("setSubIdList", state.subIdList)
        },
        setProgramQueryStartTime: (state, action) => {
            state.pageInfo.queryStartTime = action.payload
        },
        setProgramQueryEndTime: (state, action) => {
            state.pageInfo.queryEndTime = action.payload
        }
    }
})

export const { deleteCncProgram, setProgramPage, setFilterOrderId, setFilterProcessId, setFilterState, setToolDetailList, setProgramQueryStartTime, setProgramQueryEndTime } = cncProgramSlice.actions

export default cncProgramSlice.reducer