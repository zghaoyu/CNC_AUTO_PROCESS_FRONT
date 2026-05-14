import { createSlice } from "@reduxjs/toolkit";

export interface CncTaskDesc {
    taskName: string;
    start: string;
    end: string;
    process: number;
    emistate_time: string;
    state: string;
    desc: CncTaskOrderDesc[];
}

interface CncTaskOrderDesc {
    order_id: string;
    process_id: string;
    material_ids: string[];
}

export interface CncTask {
    cncName: string;
    task_desc: CncTaskDesc[]
}

const initialCncTaskData: CncTask[] = []

const cncTask = createSlice({
    name: "cncTaskSlice",
    initialState: {
        initialCncTaskData: initialCncTaskData
    },
    reducers: {
        setCncTaskData: (state, action) => {
            state.initialCncTaskData = action.payload
        }
    }
})

export const { setCncTaskData } = cncTask.actions

export default cncTask.reducer