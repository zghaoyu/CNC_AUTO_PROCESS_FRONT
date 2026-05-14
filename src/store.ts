import { configureStore } from "@reduxjs/toolkit"
import createSagaMiddleware from "redux-saga"

import mainSlice from "./features/index"
import fixtureSlice from "./features/fixture"
import materialSlice from "./features/material"
import productionSlice from "./features/production"
import palletSlice from "./features/pallet"
import palletQueueSlice from "./features/palletQueue"
import systemSetupSlice from "./features/systemSetup"
import cncInfoSlice from "./features/cncInfo"
import palletSetupSlice from "./features/palletSetup"
import cncTaskSlice from "./features/cnctask"
import cncProgramSlice from "./features/cncProgram"
import orderSlice from "./features/order"
import orderCombination from "./features/orderCombinations"
import rulesSlice from "./features/rule"

import { root_saga } from "./saga"

const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
    reducer: {
        mainSlice: mainSlice,
        fixtureSlice:fixtureSlice,
        materialSlice: materialSlice,
        productionSlice: productionSlice,
        palletSlice: palletSlice,
        palletQueueSlice: palletQueueSlice,
        systemSetupSlice: systemSetupSlice,
        cncInfoSlice: cncInfoSlice,
        palletSetupSlice: palletSetupSlice,
        cncTaskSlice: cncTaskSlice,
        cncProgramSlice: cncProgramSlice,
        orderSlice: orderSlice,
        orderCombination: orderCombination,
        rulesSlice: rulesSlice
    },
    // 使用serializableCheck禁止redux对state里的数据进行序列化检查，比如： DOM元素等不可序列化的值。
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({serializableCheck: false}).concat(sagaMiddleware)
})

sagaMiddleware.run(root_saga)

export type AppStore = typeof store
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
export default store
