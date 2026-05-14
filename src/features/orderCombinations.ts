import { createSlice } from "@reduxjs/toolkit";


const initialOrderCombinations: any[] = []

const orderCombinationSlice = createSlice({
    name: "orderCombination",
    initialState: {
        orderCombinations: initialOrderCombinations,
        loading: false,
        pageInfo: {
            page: 1,
            pageLimited: 15,
            pageCount: 1,
            queryStartTime: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
            queryEndTime: new Date(),
            queryCnc: null
        },
        combinationFiles: [],
        currentDetail: null
    },
    reducers: {
        setOrderCombination: (state, action) => {
            state.orderCombinations = action.payload.data.results
            if (action.payload.data.count) state.pageInfo.pageCount = Math.ceil(action.payload.data.count / state.pageInfo.pageLimited)
        },
        setLoadingState: (state, action) => {
            state.loading = action.payload
        },
        setCombinationPage: (state, action) => {
            state.pageInfo.page = action.payload
        },
        setCombinationQueryStartTime: (state, action) => {
            state.pageInfo.queryStartTime = action.payload
        },
        setCombinationQueryEndTime: (state, action) => {
            state.pageInfo.queryEndTime = action.payload
        },
        setCombinationFiles: (state, action) => {
            state.combinationFiles = action.payload
        },
        setCurrentDetail: (state, action) => {
            state.currentDetail = action.payload?.data
        },
        setQueryCnc: (state, action) => {
            state.pageInfo.queryCnc = action.payload
        }
    }
})

export default orderCombinationSlice.reducer

export const { setCombinationPage, setLoadingState, setCombinationQueryStartTime, setCombinationQueryEndTime, setCurrentDetail, setQueryCnc } = orderCombinationSlice.actions