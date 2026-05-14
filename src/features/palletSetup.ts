import { createSlice } from "@reduxjs/toolkit";

export interface PalletSetupInfoSlice {
    id: string;
    type: string;
    slot_number: string;
    operations: null;
}

export interface PalletSetupLocationSlice {
    location: string;
    description: string;
    operations: null;
}

const initialPalletInfoSetup: any[] = []
const initialPalletLocationSetUp: any[] = []
const initialPalletTypeSetUp: any[] = []
const changedPalletTypeList: any[] = []

const palletSetupSlice = createSlice({
    name: "palletSetup",
    initialState: {
        palletInfoSetup: initialPalletInfoSetup,
        palletTypeSetup: initialPalletTypeSetUp,
        palletLocationSetup: initialPalletLocationSetUp,
        palletLocationPageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1
        },
        palletPageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1
        },
        changedLoaction: null,
        changedPalletType: changedPalletTypeList
    },
    reducers: {
        setPalletSetupInfo: (state, action) => {
            state.palletInfoSetup = action.payload.data

            // state.palletPageInfo.pageCount = Math.ceil()
        },
        setPalletSetupType: (state, action) => {
            state.palletTypeSetup = action.payload.data.results

            state.palletPageInfo.pageCount = Math.ceil(action.payload.data.count / state.palletPageInfo.pageLimited)
        },
        setPalletSetupLocation: (state, action) => {
            state.palletLocationSetup = action.payload.data.results

            state.palletLocationPageInfo.pageCount = Math.ceil(action.payload.data.count / state.palletLocationPageInfo.pageLimited)
        },
        setPalletLocationPage: (state, action) => {
            state.palletLocationPageInfo.page = action.payload
        },
        setPalletPage: (state, action) => {
            state.palletLocationPageInfo.page = action.payload
        },
        changeLocation: (state, action) => {
            const list = [...state.palletLocationSetup]
            const index: any = state.palletLocationSetup.findIndex(l => l.location === action.payload.old_value.location)
            if (index !== undefined) {
                list.splice(index, 1, { ...state.palletLocationSetup[index], description: action.payload.new_value })
                state.palletLocationSetup = list
            }

            state.changedLoaction = list[index]
        }
    }
})

export const {
    setPalletSetupInfo,
    setPalletSetupLocation,
    setPalletLocationPage,
    setPalletPage,
    changeLocation
} = palletSetupSlice.actions

export default palletSetupSlice.reducer