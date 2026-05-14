import { createSlice } from "@reduxjs/toolkit";
import { ProductionOrder } from "../api/api";

const i_orderList: ProductionOrder[] = []
const selectOrderOptions: any[] = []

const orderSlice = createSlice({
    name: "orderSlice",
    initialState: {
        orderList: i_orderList,
        selectOrderOptions: selectOrderOptions,
        filterState: '未组合',
        materialList: [],
        pageInfo: {
            page: 1,
            pageLimited: 15,
            pageCount: 1,
            queryStartTime: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
            queryEndTime: new Date(),
            queryOrderId: "全部",
            queryDrawId: "",
            material_type: "全部"
        },
    },
    reducers: {
        setMaterialList: (state, action) => {
            state.materialList = action.payload.data
        },
        setOrderList: (state, action) => {
            state.orderList = action.payload.data.results
            if (action.payload.data.count) {
                state.pageInfo.pageCount = Math.ceil(action.payload.data.count / state.pageInfo.pageLimited)
            } else {
                state.pageInfo.pageCount = 1
            }
            state.selectOrderOptions = action.payload.data.results.map((o: any) => { return { order_id: o.order_id, process_id: o.process_id, id: o.id, state: o.state } })
        },
        setSelectOrderOptions: (state, action) => {
            const list = action.payload.data.results || action.payload.data
            state.selectOrderOptions = list.map((o: any) => { return { order_id: o.order_id, process_id: o.process_id, id: o.id, state: o.state } })
        },
        setOrderPage: (state, action) => {
            state.pageInfo.page = action.payload
        },
        filterOrderListByState: (state, action) => {
            state.filterState = action.payload
        },
        setOrderQueryStartTime: (state, action) => {
            state.pageInfo.queryStartTime = action.payload
        },
        setOrderQueryEndTime: (state, action) => {
            state.pageInfo.queryEndTime = action.payload
        },
        setOrderQueryOrderId: (state, action) => {
            state.pageInfo.queryOrderId = action.payload
        },
        setOrderQueryDrawId: (state, action) => {
            state.pageInfo.queryDrawId = action.payload
        },
        setFilterMaterialType: (state, action) => {
            state.pageInfo.material_type = action.payload
        }
    }
})

export const {
    setOrderPage,
    filterOrderListByState,
    setOrderQueryStartTime,
    setOrderQueryEndTime,
    setOrderQueryOrderId,
    setOrderQueryDrawId,
    setFilterMaterialType
} = orderSlice.actions

export default orderSlice.reducer