import { createSlice } from "@reduxjs/toolkit";
import { dateToStringYMDHMS } from "../utils/date";

export interface PalletInterface {
    pallet_id: string;
    slot_index: string;
    fixture_id: string;
    time: string;
    create_by: string;
    operations: null
}

const palletData: PalletInterface[] = []

const palletSlice = createSlice({
    name: "pallet",
    initialState: {
        palletData: palletData
    },
    reducers: {
        setPallet: (state, action) => {
            state.palletData = action.payload
        },
        addPallet: (state, action) => {
            const palletData = [...state.palletData]
            const newData: PalletInterface = {
                pallet_id: action.payload.pallet_id,
                slot_index: action.payload.slot_index,
                fixture_id: action.payload.fixture_id,
                time: dateToStringYMDHMS(new Date()),
                create_by: "Admin",
                operations: null
            }
            palletData.splice(1, 0, newData)
            state.palletData = palletData
        },
        deletePallet: (state, action) => {
            const palletData_ = [...state.palletData]
            palletData_.splice(action.payload, 1)
            state.palletData = palletData_
        }
    }
})

export const { setPallet, addPallet, deletePallet } = palletSlice.actions

export default palletSlice.reducer