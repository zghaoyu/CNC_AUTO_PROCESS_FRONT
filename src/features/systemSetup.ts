import { createSlice } from "@reduxjs/toolkit";
import { CncToolLibs, CncTools, PatchedCncToolLibs, PatchedCncToolsUpdate, TypeEnum, UsergroupSerializer } from "../api/api";

export interface FixtureSetup {
    fixture_id: string;
    fixture_type: string;
    upload_time: string;
    uploader: string;
    operations: null;
}

export interface FlightSetup {
    flight: string;
    start_time: string;
    end_time: string;
    operations: null;
}

export interface PalletsSetup {
    workstation: string;
    pallet_type: string;
    slot_number: string;
    operations: null;
}

export interface PersonalSetup {
    id: number;
    user_name: string;
    usergroup_name: string;
    created_time: string;
    operations: null;
}

export interface RoleSetup {
    rolename: string;
    operations: null;
}

export interface userGroupetup {
    id: number;
    name: string;
    permissions: any;
    operations: null;
}

export interface ToolLibInfo {
    tool_name: string;
    location_number: any;
    lib_name: string;
}

export interface Tool {
    id: any;
    name: string;
    type: TypeEnum;
    diameter: string;
    length: string;
    avoid_length: string;
    operations: null
}

const initalFixtureSetup: FixtureSetup[] = []
const initalPalletSetup: PalletsSetup[] = []
const initalFlightSetup: FlightSetup[] = []
const initalToolsSetup: any[] = []
const initalTools: Tool[] = []
const initalToolLibsSetup: any[] = []
const initialPersonalSetup: PersonalSetup[] = []
const initialRoles: RoleSetup[] = []
const initialUserGroup: userGroupetup[] = []
const initialPermission: any[] = []
const initialChangedToolLibs: PatchedCncToolLibs[] = []
const initalChangedTool: PatchedCncToolsUpdate = {}
const initalSelectToolOptions: any[] = []
const initialFixtureType: any[] = []

const systemSetupSlice = createSlice({
    name: "systemSetupSlice",
    initialState: {
        fixtrueSetup: initalFixtureSetup,
        fixtureTypes: initialFixtureType,
        palletSetup: initalPalletSetup,
        flightSetup: initalFlightSetup,
        toolsSetup: initalToolsSetup,
        tools: initalTools,
        selectToolOptions: initalSelectToolOptions,
        toolsEmpty: false,
        toolLibsSetup: initalToolLibsSetup,
        currentToolLibName: '',
        filterToolType: '全部',
        personalSetup: initialPersonalSetup,
        roles: initialRoles,
        usergroup: initialUserGroup,
        initialPermission: initialPermission,
        changedTool: initalChangedTool,
        pageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
        },
        toolPageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
        },
        toolLibPageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
        },
        fixturePageInfo: {
            page: 1,
            pageLimited: 18,
            pageCount: 1,
        },
        changedToolLibs: initialChangedToolLibs,
        currentEditToolLocation: 0
    },
    reducers: {
        setFixtureSetup: (state, action) => {
            if (action.payload.data === null) {
                state.fixtrueSetup = []
                return
            }

            const list: any[] = []
            action.payload.data.results.forEach((d: any) =>{
                list.push({
                    fixture_id: d.fixture_id,
                    fixture_type: d.fixture_type,
                    create_time: d.create_time,
                    creator: d.creator,
                    operations: null
                })
            })
            state.fixtrueSetup = list
            state.fixturePageInfo.pageCount = Math.ceil(action.payload.data.count / state.fixturePageInfo.pageLimited)
        },
        setfixtureTypes: (state, action) => {
            state.fixtureTypes = action.payload.data
        },
        setPalletSetup: (state, action) => {
            state.palletSetup = action.payload
        },
        setFlightSetup: (state, action) => {
            state.flightSetup = action.payload
        },
        setSelectToolOptions: (state, action) => {
            state.selectToolOptions = [...state.selectToolOptions, ...action.payload.data.results.map((t: any) => { return { name: t.name, id: t.id } })]
        },
        setToolsSetup: (state, action) => {
            let list: any[] = []
            const dataList = action.payload.data?.results || action.payload.data
            dataList.forEach((d: any, i: number) => {
                const location_lib = d.libs_info.find((l: any) => l.lib.name === state.currentToolLibName)

                const data: any = {
                    id: d.id,
                    index: i + 1,
                    libs_info: d.libs_info,
                    name: d.name,
                    type: d.type,
                    diameter: d.diameter,
                    length: d.length,
                    location: location_lib?.location,
                    avoid_length: d.avoid_length,
                    uploader: d.creator,
                    operations: null
                }

                list.push(data)
            })

            list = list.sort((a, b) => a.location - b.location)
            state.toolsSetup = list
            state.toolLibPageInfo.pageCount = Math.ceil(action.payload.data.length / state.toolLibPageInfo.pageLimited)
        },
        setTools: (state, action) => {
            if (action.payload.data.results.length === 0) {
                state.toolsEmpty = true
                state.tools = []
                return
            }

            const tools: Tool[] = []

            action.payload.data.results.forEach((d: any, i: number) => {
                tools.push({ id: d.id, name: d.name, type: d.type, diameter: d.diameter, length: d.length || '', avoid_length: d.avoid_length, operations: null })
            })

            if (action.payload.data.count) state.toolPageInfo.pageCount = Math.ceil(action.payload.data.count / state.toolPageInfo.pageLimited)
            state.tools = tools
            state.selectToolOptions = tools.map(t => { return { name: t.name, id: t.id } })
        },
        setToolLibsSetup: (state, action) => {
            state.toolLibsSetup = action.payload.data
        },
        setCurrentToolLibName: (state, action) => {
            state.currentToolLibName = action.payload
        },
        setPersonalSetup: (state, action) => {
            const list: any[] = []
            action.payload.forEach((d: any) => {
                const data = {
                    id: d.id,
                    user_name: d.user_info.username,
                    usergroup_name: d.user_info.groups,
                    created_time: d.user_info.created_time,
                    operations: null
                }

                list.push(data)
            })

            state.personalSetup = list
        },
        setRoles: (state, action) => {
            const list: any[] = []
            action.payload.data.forEach((d: any) => {
                const data = {
                    ...d,
                    operations: null
                }

                list.push(data)
            })

            state.roles = list
        },
        setUsergroup: (state, action) => {
            const list: any[] = []
            action.payload.data.forEach((d: UsergroupSerializer) => {
                const data = {
                    ...d,
                    permissions: d.permissions,
                    operations: null
                }

                list.push(data)
            })

            state.usergroup = list
        },
        setPermission: (state, action) => {
            state.initialPermission = action.payload
        },
        changeUsergroup: (state, action) => {
            state.usergroup = [...action.payload]
        },
        changeTools: (state, action) => {
            const tools = [...state.tools]
            let data: any = state.tools.find(t => t.name === action.payload.old_value.name)
            const index = state.tools.findIndex(t => t.name === action.payload.old_value.name)
            if (action.payload.value === "刀具直径") {
                data.diameter = action.payload.new_value
            }

            if (action.payload.value === "刀具长度") {
                data.length = action.payload.new_value
            }

            if (action.payload.value === "避位长度") {
                data.avoid_length = action.payload.new_value
            }

            tools.splice(index, 1, data)
            state.tools = tools

            const id = state.tools[index].id
            const { operations, ...rest } = data
            state.changedTool = { id: id, ...rest }
        },
        changeToolsSetup: (state, action) => {
            const toolsSetup = [...state.toolsSetup]
            const index = state.toolsSetup.findIndex(t => t.name === action.payload.old_value.name)
            if (state.currentEditToolLocation === 0) state.currentEditToolLocation = toolsSetup[index].location

            if (action.payload.value === "刀具直径") {
                toolsSetup.splice(index, 1, { ...toolsSetup[index], diameter: action.payload.new_value })
            }

            if (action.payload.value === "刀具长度") {
                toolsSetup.splice(index, 1, { ...toolsSetup[index], length: action.payload.new_value })
            }

            if (action.payload.value === "刀具位置") {
                toolsSetup.splice(index, 1, { ...toolsSetup[index], location: action.payload.new_value })
            }

            if (action.payload.value === "避位长度") {
                toolsSetup.splice(index, 1, { ...toolsSetup[index], avoid_length: action.payload.new_value })
            }

            state.toolsSetup = toolsSetup

            const id = state.toolsSetup[index].id
            const { operations, ...rest } = toolsSetup[index]

            const locationInfo = toolsSetup[index].libs_info.find((lib: any) => lib.lib.name === state.currentToolLibName)
            
            if (state.currentEditToolLocation !== toolsSetup[index].location) {
                state.changedTool = {
                    id: id,
                    diameter: toolsSetup[index].diameter,
                    length: toolsSetup[index].length,
                    location: toolsSetup[index].location || Number(locationInfo.location)
                }
            } else {
                state.changedTool = {
                    id: id,
                    diameter: toolsSetup[index].diameter,
                    length: toolsSetup[index].length
                }
            }

        },
        setCurrentEditToolLocation: (state, action) => {
            state.currentEditToolLocation = action.payload
        },
        changeToolLibsSetup: (state, action) => {
            const toolLibsSetup = [...state.toolLibsSetup]
            const index = action.payload.index
            if (action.payload.type === "name") {
                toolLibsSetup.splice(index, 1, { ...toolLibsSetup[index], name: action.payload.name })
            }

            if (action.payload.type === "max_location") {
                toolLibsSetup.splice(index, 1, { ...toolLibsSetup[index], max_location: action.payload.max_location })
            }

            state.toolLibsSetup = toolLibsSetup

            const id = state.toolLibsSetup[index].id
            const l = [...state.changedToolLibs]
            const existedIndex = state.toolLibsSetup.findIndex(tl => tl.id === action.payload.id)
            if (existedIndex === undefined) {
                l.push({
                    id: id,
                    name: action.payload.name,
                    max_location: action.payload.max_location
                })
            } else {
                l.splice(index, 1, {
                    id: id,
                    name: action.payload.name,
                    max_location: action.payload.max_location
                })
            }
            state.changedToolLibs = l
        },
        changeUser: (state, action) => {
            const user = [...state.personalSetup]
            let data: any = state.personalSetup.find(p => p.user_name === action.payload.old_value.user_name)
            const index = state.personalSetup.findIndex(p => p.user_name === action.payload.old_value.user_name)
            data.usergroup_name = action.payload.new_value

            user.splice(index, 1, data)
            state.personalSetup = user
        },
        setFilterToolType: (state, action) => {
            state.filterToolType = action.payload
        },
        setToolPageInfo: (state, action) => {
            state.toolPageInfo.page = action.payload
        },
        setToolLibPageInfo: (state, action) => {
            state.toolLibPageInfo.page = action.payload
        },
        setPageInfo: (state, action) => {
            state.pageInfo = action.payload
        },
        setFixturePageInfo: (state, action) => {
            state.fixturePageInfo = action.payload
        },
        setPage: (state, action) => {
            state.pageInfo.page = action.payload
        },
        setToolPage: (state, action) => {
            state.toolPageInfo.page = action.payload
        },
        setToolLibPage: (state, action) => {
            state.toolLibPageInfo.page = action.payload
        },
        setFixturePage: (state, action) => {
            state.fixturePageInfo.page = action.payload
        }
    }
})

export const {
    setFixtureSetup,
    setPalletSetup,
    setFlightSetup,
    setToolsSetup,
    changeUsergroup,
    setCurrentToolLibName,
    changeTools,
    changeUser,
    changeToolsSetup,
    changeToolLibsSetup,
    setToolPageInfo,
    setToolLibPageInfo,
    setPageInfo,
    setPage,
    setToolPage,
    setToolLibPage,
    setSelectToolOptions,
    setFilterToolType,
    setCurrentEditToolLocation,
    setFixturePage
} = systemSetupSlice.actions

export default systemSetupSlice.reducer