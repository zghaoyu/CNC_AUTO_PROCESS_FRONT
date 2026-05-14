import { createSlice } from "@reduxjs/toolkit"
import { dateToStringYMDHMS } from "../utils/date";

export interface MaterialInterface {
    id: string;
    order_id: string;
    yield_number: number;
    create_time: string;
    creator: number;
    operations: null;
}

const initMaterialData: MaterialInterface[] = []

const materialSlice = createSlice({
    name: "material",
    initialState: {
        selectOrder: null,
        materialData: initMaterialData,
        pageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
            queryStartTime: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
            queryEndTime: new Date()
        },
        material_id: ''
    },
    reducers: {
        setSelectOrder: (state, action) => {
            state.selectOrder = action.payload
        },
        setMaterialData: (state, action) => {
            if (action.payload.data === null) {
                state.materialData = []
                return
            }

            const list: MaterialInterface[] = []
            action.payload.data.results.forEach((d: any) => {
                list.push({ 
                    id: d.id,
                    order_id: d.order_id,
                    yield_number: d.yield_number,
                    create_time: d.create_time,
                    creator: d.creator,
                    operations: null 
                }
                )
            })

            state.pageInfo.pageCount = Math.ceil(action.payload.data.count / state.pageInfo.pageLimited)
            state.materialData = list
        },
        deleteMaterialData: (state, action) => {
            const materialData_ = [...state.materialData]
            materialData_.splice(action.payload, 1)
            state.materialData = materialData_
        },
        addMaterialData: (state, action) => {
            const materialData_ = [...state.materialData]
            const newDate = {
                id: action.payload.material_id,
                order_id: action.payload.order_id,
                yield_number: action.payload.production_number,
                create_time: dateToStringYMDHMS(new Date()),
                creator: 1,
                operations: null
            }
            materialData_.splice(1, 0, newDate)

            state.materialData = materialData_
        },
        setMaterialPage: (state, action) => {
            state.pageInfo.page = action.payload
        },
        setMaterialId: (state, action) => {
            state.material_id = action.payload.data.code
        },
        setMaterialQueryStartTime: (state, action) => {
            state.pageInfo.queryStartTime = action.payload
        },
        setMaterialQueryEndTime: (state, action) => {
            state.pageInfo.queryEndTime = action.payload
        }
    }
})

export const { setSelectOrder, setMaterialData, deleteMaterialData, addMaterialData, setMaterialPage, setMaterialQueryStartTime, setMaterialQueryEndTime } = materialSlice.actions

export default materialSlice.reducer