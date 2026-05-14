import { createSlice } from "@reduxjs/toolkit";
import { ToolParameterConfig } from "../api/api";

const addRuleList_: ToolParameterConfig[] = []

const cncRules = createSlice({
    name: "rule",
    initialState: {
        rules: [],
        pageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
        },
        updateRuleList: [],
        addRuleList: addRuleList_
    },
    reducers: {
        setRules: (state, action) => {
            state.rules = action.payload.data.results
        },
        setUpdateRuleList: (state, action) => {
            state.updateRuleList = action.payload
        },
        setAddRuleList: (state, action) => {
            const list: ToolParameterConfig[] = [...state.addRuleList]

            const data: ToolParameterConfig = {
                tool_type: action.payload.toolType,
                diameter_range: `${action.payload.rule[0].operator}${action.payload.rule[0].value}`,
                length_range: `${action.payload.rule[1].operator}${action.payload.rule[1].value}`,
                avoid_length_range: `${action.payload.rule[2].operator}${action.payload.rule[2].value}`
            }

            list.push(data)

            state.addRuleList = list
        },
        deleteRule: (state, action) => {
            
        }
    }
})

export const { setRules, setUpdateRuleList, setAddRuleList } = cncRules.actions

export default cncRules.reducer