import { createSlice } from "@reduxjs/toolkit"
import { dateToStringYMDHMS } from "../utils/date";
import Unschedule from "../content/Production/unschdule";

export interface ProductionInterface {
    order_id: string;
    process_id: string;
    draw_id: string;
    priority: string;
    schedule_time: string;
    flights: string;
    state: string;
    start: string;
    end: string;
    create_by: string;
    operations: null
}

export interface UnScheduleProductionInterface {
    order_id: string;
    process_id: string;
    draw_id: string;
    materials: string;
    production_number: string;
    priority: string;
    schedule_time: string;
    flights: string;
    create_by: string;
    operations: null;
}

export interface ScheduleProductionInterface {
    order_id: string;
    process_id: string;
    draw_id: string;
    materials: string;
    production_number: string; 
    schedule_time: string;
    flights: string;
    start: string;
    end: string;
    state: string;
}

const initialState: ProductionInterface[] = []
const unScheduleData: UnScheduleProductionInterface[] = []
const scheduleData: ScheduleProductionInterface[] = []

const productionSlice = createSlice({
    name: "production",
    initialState: {
        data: initialState,
        scheduleData: scheduleData,
        unscheduleData: unScheduleData,
        allProcessList: []
    },
    reducers: {
        setAllProcessList: (state, action) => {
            if (action.payload === undefined || typeof action.payload === "string") {
                state.allProcessList = []
            } else {
                let list = []
                list = action.payload.data || action.payload
                state.allProcessList = list.map((d: any) => d.op_code ? `${d.op_id}(${d.op_code || "暂无"})` : d)
            }
        },
        setProduction: (state, action) => {
            state.data = action.payload
        },
        setScheduleProduction: (state, action) => {
            state.scheduleData = action.payload
        },
        addProduction: (state, action) => {
            const prevData = [...state.data]
            const payloadData: ProductionInterface = {
                order_id: action.payload.order_id,
                process_id: action.payload.process_id,
                draw_id: action.payload.draw_id || 0,
                priority: action.payload.priority,
                schedule_time: dateToStringYMDHMS(new Date()),
                flights: "早班",
                state: "unschedlue",
                start: dateToStringYMDHMS(new Date()),
                end: dateToStringYMDHMS(new Date()),
                create_by: "Admin",
                operations: null
            }

            prevData.splice(1, 0, payloadData)
            state.data = prevData
        },
        deleteProduction: (state, action) => {
            const prevData = [...state.data]
            prevData.splice(action.payload, 1)
            state.data = prevData
        },
        setScheduleData: (state, action) => {
            state.scheduleData = action.payload
        },
        setUnscheduleData: (state, action) => {
            state.unscheduleData = action.payload
        },
        editUnsechdeleData: (state, action) => {
            const index = action.payload.index
            const data = action.payload.data

            const unscheduleData_ = [...state.unscheduleData]
            
            unscheduleData_.splice(index, 1, { ...state.unscheduleData[index], priority: data })
            state.unscheduleData = unscheduleData_
        }
    }
})

export const {
    setProduction,
    addProduction,
    deleteProduction,
    setScheduleProduction,
    setScheduleData,
    setUnscheduleData,
    editUnsechdeleData,
    setAllProcessList
} = productionSlice.actions

export default productionSlice.reducer