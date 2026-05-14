import { Autocomplete, Box, Button, Card, CircularProgress, MenuItem, Select, TextField, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import AddIcon from "@mui/icons-material/Add"
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';

import { useEffect, useMemo, useState } from "react";

import CustomTables, { CustomCellProps, TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { changeToolLibsSetup, changeToolsSetup, setCurrentEditToolLocation, setCurrentToolLibName, setToolLibPage, ToolLibInfo } from "../../features/systemSetup";
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import CustomDialog, { CustomDialogBtnInfo } from "../../component/CustomDialog";
import { CncToolLibs, PatchedCncToolLibs, PatchedCncToolsUpdate, UsersApiAxiosParamCreator } from "../../api/api";
import { setLoading, setTableOperatrRow } from "../../features";
import { getList } from "../../utils/getList";
import DatePicker from "react-datepicker";

function TableHeadToolLib() {
    const dispatch = useAppDispatch()
    const currentToolLibName = useAppSelector(state => state.systemSetupSlice.currentToolLibName)
    const toolLibs = useAppSelector(state => state.systemSetupSlice.toolLibsSetup)

    const libs = useMemo(() => {
        if (!toolLibs || toolLibs.length == 0) return []
        return toolLibs.map((t: any) => t.name)
    }, [toolLibs])

    useEffect(() => {
        if (!toolLibs || toolLibs.length == 0) return
        const info: any = toolLibs[0]
        dispatch(setCurrentToolLibName(info.name))
    }, [toolLibs])

    return (
        <Box>
            <Select
                value={currentToolLibName}
                size="small"
                sx={{
                    "& .MuiOutlinedInput-notchedOutline": {
                        border: "none", // 隐藏边框
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        border: "none", // 悬停时隐藏
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        border: "none", // 聚焦时隐藏
                    },
                    "& .MuiSelect-select": {
                        fontSize: "0.85rem", // 确保下拉框字体一致
                    },
                    fontSize: "0.85rem", // 直接调整字体大小
                    background: "white",
                    borderRadius: "0rem",
                    height: "1.35rem",
                    ml: "0.5rem"
                }}
                onChange={(e) => { dispatch(setCurrentToolLibName(e.target.value)) }} >
                {
                    libs.map((option, index) => {
                        return (<MenuItem key={index} value={option} sx={{ fontSize: "0.85rem" }}>{option}</MenuItem>)
                    })
                }
            </Select>
        </Box>
    )
}

export default function Fixtures() {
    const dispatch = useAppDispatch()
    const [toolLibSetupDialog, setToolLibSetupDialog] = useState<boolean>(false)
    const [addMode, setAddMode] = useState<boolean>(false)
    const [addInfo, setAddInfo] = useState<ToolLibInfo>({ tool_name: '', lib_name: '', location_number: 1 })
    const [newToolName, setNewToolName] = useState('')
    const [newToolLib, setNewToolLib] = useState('')
    const [openConfirmToolLocationDialog, setOpenConfirmToolLocationDialog] = useState(false)
    const [newToolLocation, setNewToolLocation] = useState("1")
    const [openCopyToolLibSetup, setOpenCopyToolLibSetup] = useState(false)
    const [sourceLib, setSourceLib] = useState('')
    const [targetLib, setTargetLib] = useState('')
    const [optionPage, setOptionPage] = useState(1)
    const [openDeleteToolLibDeleteDialog, setOpenDeleteToolLibDeleteDialog] = useState(false)
    const [deleteToolLibInfo, setDeleteToolLibInfo] = useState<any>()

    const toolsSetup = useAppSelector(state => state.systemSetupSlice.toolsSetup)
    const tools = useAppSelector(state => state.systemSetupSlice.tools)
    const selectToolOptions = useAppSelector(state => state.systemSetupSlice.selectToolOptions)
    const toolsEmpty = useAppSelector(state => state.systemSetupSlice.toolsEmpty)
    const currentToolLibName = useAppSelector(state => state.systemSetupSlice.currentToolLibName)
    const userInfo = useAppSelector(state => state.mainSlice.userInfo)
    const tableOperatrRow: any = useAppSelector(state => state.mainSlice.tableOperatrRow)
    const changedTool = useAppSelector(state => state.systemSetupSlice.changedTool)
    const toolLibs = useAppSelector(state => state.systemSetupSlice.toolLibsSetup)
    const changedToolLibs = useAppSelector(state => state.systemSetupSlice.changedToolLibs)
    const toolLibPageInfo = useAppSelector(state => state.systemSetupSlice.toolLibPageInfo)
    const toolPageInfo = useAppSelector(state => state.systemSetupSlice.toolPageInfo)
    const loading = useAppSelector(state => state.mainSlice.loading)

    const updateLocationOptions = useMemo(() => {
        const toolLib = toolLibs.find(tl => tl.name === currentToolLibName)
        if (toolLib === undefined) return []
        return getList(toolLib.max_location)
    }, [currentToolLibName])

    const pageToolsSetup = useMemo(() => {
        let list: any[] = []
        toolsSetup.forEach((t: any, i: number) => {
            let { id, libs_info, ...rest } = t
            rest.index = i + 1
            rest.length = rest.length === '' ? "暂无" : rest.length

            if (i >= (toolLibPageInfo.page - 1) * toolLibPageInfo.pageLimited && i < toolLibPageInfo.page * toolLibPageInfo.pageLimited) list.push(rest)
        })

        return list
    }, [toolsSetup, currentToolLibName, toolLibPageInfo.page])

    const toolLibSelect = useMemo(() => {
        return toolLibs.map(t => t.name)
    }, [toolLibs])

    const locationOptions = useMemo(() => {
        const libName = newToolLib || currentToolLibName
        const toolLib = toolLibs.find(tl => tl.name === libName)
        if (toolLib === undefined) return []
        return getList(toolLib.max_location)
    }, [newToolLib, currentToolLibName])

    const handleEditData = (index: number) => {
        if (tableOperatrRow === null) {
            dispatch(setTableOperatrRow(index))
        } else {
            dispatch(setTableOperatrRow(null))
            const lib = toolLibs.find(tl => tl.name === currentToolLibName)
            if (lib === undefined) return

            const targetLib = toolLibs.find(lib => lib.name === currentToolLibName)
            if (targetLib) dispatch({ type: "update_tools_info", payload: { data: { ...changedTool, libs: lib.id }, query_toolLib: targetLib.id } })
            dispatch(setCurrentEditToolLocation(0))
        }
    }

    const handleDeleteData = (index: number) => {
        const lib_info: any = toolLibs.find((t: any) => t.name === currentToolLibName)
        const targetTool = toolsSetup.find(t => t.name === pageToolsSetup[index].name)
        if (targetTool) {
            dispatch({ type: "delete_tool_info", payload: { id: targetTool.id, libId: lib_info.id } })
        } else {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未找到对应的刀具ID', type: "error" } })
        }
    }

    const handleCloseToolLibSetupDialog = () => {
        setToolLibSetupDialog(false)
    }

    const handleClickAddToolLib = () => {
        const info: any = userInfo
        if (!userInfo) return
        const data: CncToolLibs = {
            name: addInfo.lib_name,
            max_location: addInfo.location_number,
            creator: info.user_id
        }

        dispatch({ type: "add_tool_lib_info", payload: { data: data, query: currentToolLibName } })
        setAddMode(false)
        setAddInfo({ lib_name: "", tool_name: "", location_number: 26 })
    }

    const handleChangeToolLib = (type: string, index: number) => (e: any) => {
        const value = e.target.value
        const info: any = toolLibs[index]
        const data: PatchedCncToolLibs = {
            id: info.id,
            max_location: type === 'max_location' ? value : info.max_location,
            name: type === 'name' ? value : info.name
        }

        dispatch(changeToolLibsSetup({ id: data.id, max_location: data.max_location, name: data.name, index: index, type: type }))
    }

    const onClickAddToolInfo = () => {
        const newTool: any = selectToolOptions.find((t: any) => t.name === newToolName)
        const newToolLib_: any = toolLibs.find(t => t.name === newToolLib)

        if (!newTool || !newToolLib_ || !newToolLocation) {
            const errMsg = !newTool ? '刀具名称不能为空！' : !newToolLib_ ? "刀具库名称不能为空！" : "刀具位置不能为空！"
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: errMsg, type: "error" } })
            return
        }

        const data: PatchedCncToolsUpdate = {
            id: newTool.id,
            location: Number(newToolLocation),
            libs: newToolLib_.id
        }

        dispatch({ type: "update_tools_info", payload: { data: data, query_toolLib: newToolLib_.id } })
        setOpenConfirmToolLocationDialog(false)
    }

    const onClickCopyToolLib = () => {
        const source_lib: any = toolLibs.find(t => t.name === sourceLib)
        const target_lib: any = toolLibs.find(t => t.name === targetLib)
        if (source_lib.name === target_lib.name) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '目标刀具库与源刀具库一致不可操作！', type: "error" } })
            return
        }

        const data: PatchedCncToolLibs = {
            id: target_lib.id,
            name: target_lib.name,
            max_location: source_lib.max_location,
            sample_lib_id: source_lib.id
        }

        dispatch({ type: "update_tool_libs_info", payload: data })
        setOpenCopyToolLibSetup(false)
    }

    const updateToolLib = () => {
        changedToolLibs.forEach((d) => {
            dispatch({ type: "update_tool_libs_info", payload: d })
        })

        setToolLibSetupDialog(false)
    }

    const handleFetchTool = (event: any) => {
        const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
        const isBottom = Math.abs(scrollHeight - scrollTop - clientHeight) < 1;

        if (isBottom) {
            if (optionPage + 1 > toolPageInfo.pageCount) return
            setOptionPage((p) => { return p + 1 })
            dispatch({ type: "get_tools_name", payload: { limit: toolPageInfo.pageLimited, page: optionPage + 1 } })
            // 加载更多数据
        }
    };

    const handleReGetData = (msg: string) => () => {
        if (loading) return
        const info: any = toolLibs.find((t: any) => t.name === currentToolLibName)
        if (info) {
            dispatch({ type: "get_tools_info", payload: { lib_id: info.id, showSnackBar: msg } })
        } else {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '没有找到对应的刀具库！', type: "error" } })
        }
        dispatch(setLoading(true))

    }

    useEffect(() => {
        return () => {
            dispatch(setTableOperatrRow(null))
        }
    }, [])

    useEffect(() => {
        if (toolsSetup.length === 0 || locationOptions.length === 0) return

        const location = Number(toolsSetup[toolsSetup.length - 1].location) + 1
        if (location > locationOptions.length) return

        setNewToolLocation(location.toString())
    }, [toolsSetup, locationOptions])

    useEffect(() => {
        if (!toolLibs || toolLibs.length === 0) {
            dispatch({ type: "get_tool_libs_info" })
            return
        }

        if (tools.length === 0 && !toolsEmpty) {
            dispatch({ type: "get_tools_info", payload: { lib_id: undefined, limit: toolPageInfo.pageLimited, page: toolPageInfo.page } })
            return
        }

        if (!currentToolLibName) return
        if (toolLibSetupDialog) return

        const info: any = toolLibs.find((t: any) => t.name === currentToolLibName)
        if (info) dispatch({ type: "get_tools_info", payload: { lib_id: info.id } })

    }, [toolLibs, tools, toolsEmpty, currentToolLibName, toolLibSetupDialog, toolPageInfo.page])

    useEffect(() => {
        if (selectToolOptions.length === 0) return
        setNewToolName(selectToolOptions[0].name)
    }, [selectToolOptions])

    useEffect(() => {
        if (toolLibs.length === 0) return
        setNewToolLib(toolLibs[0].name)
        dispatch(setCurrentToolLibName(toolLibs[0].name))
    }, [toolLibs])

    const toolLibSetupDialogBtns: CustomDialogBtnInfo[] = [
        { text: "确认", handle: () => { updateToolLib() } },
        { text: "关闭", handle: () => { setToolLibSetupDialog(false) } }
    ]

    const confirmToolLocationDialogBtns: CustomDialogBtnInfo[] = [
        { text: "确认", handle: () => { onClickAddToolInfo() } },
        { text: "关闭", handle: () => { setOpenConfirmToolLocationDialog(false) } }
    ]

    const copyToolLibSetupBtns: CustomDialogBtnInfo[] = [
        { text: "确认", handle: () => { onClickCopyToolLib() } },
        { text: "关闭", handle: () => { setOpenCopyToolLibSetup(false) } }
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "编辑数据", fn: handleEditData, element: <EditIcon color="primary" sx={{ fontSize: "1.2rem" }} />, dialogTitleText: "编辑刀具信息"
            },
            {
                tooltip: "删除数据", fn: handleDeleteData, element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />, dialogTitleText: "删除刀具信息"
            }
        ]
    }

    const fixtureTableHead: TableHeadItem[] = [
        {
            text: "序号"
        },
        {
            text: "刀具名称", deleteConfirm: true, showOnEditTitle: true
        },
        {
            text: "刀具类型", deleteConfirm: true
        },
        {
            text: "刀具直径(mm)",
            editable: true,
            fn: (item: any) => {
                dispatch(changeToolsSetup({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            },
            deleteConfirm: true
        },
        {
            text: "刀具长度(mm)",
            editable: true,
            fn: (item: any) => {
                dispatch(changeToolsSetup({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            },
            deleteConfirm: true
        },
        {
            text: "刀具位置",
            editable: true,
            editType: 'select',
            editSelectOptions: updateLocationOptions,
            fn: (item: any) => {
                dispatch(changeToolsSetup({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            },
            deleteConfirm: true
        },
        {
            text: "避位长度(mm)",
            editable: true,
            fn: (item: any) => {
                dispatch(changeToolsSetup({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            },
            deleteConfirm: true
        },
        {
            text: "上传者"
        },
        {
            text: "操作"
        }
    ]

    const ToolLibDeleteDialogBtns: CustomDialogBtnInfo[] = [
        {
            text: '确认', handle: () => {
                setOpenDeleteToolLibDeleteDialog(true)
                if (!deleteToolLibInfo) return
                dispatch({ type: "delete_tool_lib_info", payload: { data: deleteToolLibInfo.id, query: currentToolLibName } })
            }
        },
        { text: '取消', handle: () => { setOpenDeleteToolLibDeleteDialog(false) } },
    ]

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomButton
                    tooltipText={"编辑刀具库"}
                    buttonText={"编辑刀具库"}
                    handle={() => { setToolLibSetupDialog(true) }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ width: "6rem" }} />
                <CustomKeyValue
                    keyText={"刀具名称"}
                    value={newToolName}
                    width="15rem"
                    type="select"
                    selectOptions={selectToolOptions.map((s: any) => s.name)}
                    keyWidth={30}
                    sx={{ ml: "1rem" }}
                    handleOnchange={(e) => { setNewToolName(e.target.value) }}
                    handleScrollEnd={handleFetchTool} />
                <CustomKeyValue
                    keyText={"刀具库"}
                    value={newToolLib}
                    width="13.5rem"
                    type="select"
                    selectOptions={toolLibs.map((t: any) => t.name)}
                    keyWidth={30} sx={{ ml: "1rem" }}
                    handleOnchange={(e) => { setNewToolLib(e.target.value) }} />
                <CustomKeyValue
                    keyText={"刀具位置"}
                    value={newToolLocation}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    width="15rem"
                    type="select"
                    selectOptions={locationOptions}
                    handleOnchange={(e) => { setNewToolLocation(e.target.value) }} />
                <CustomButton
                    tooltipText={"点击添加刀具信息"}
                    buttonText={"添加"}
                    handle={() => { onClickAddToolInfo() }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
                <CustomButton
                    tooltipText={"复制刀库信息"}
                    buttonText={"复制刀库"}
                    variant={"contained"}
                    sx={{ ml: "1rem" }}
                    handle={() => {
                        setOpenCopyToolLibSetup(true)
                    }} />
            </Box>

            <CustomDialog
                dialogTitle={"刀具库配置"}
                open={toolLibSetupDialog}
                handleClose={handleCloseToolLibSetupDialog}
                btnInfos={toolLibSetupDialogBtns}>
                <Box sx={{ width: "35rem", fontSize: "0.85rem", mb: "1rem" }}>
                    <Box sx={{ display: "flex", alignItems: "center", border: "1px solid #efefef", fontWeight: "bold" }}>
                        <Box sx={{ width: "40%", textAlign: "center", p: "0.3rem 0rem" }}>刀具库</Box>
                        <Box sx={{ width: "30%", textAlign: "center", p: "0.3rem 0rem", borderLeft: "1px solid #efefef" }}>最大刀具数</Box>
                        <Box sx={{ width: "30%", textAlign: "center", borderLeft: "1px solid #efefef", p: "0.3rem 0rem" }}>操作</Box>
                    </Box>
                    {
                        addMode ?
                            <Box sx={{ display: "flex", alignItems: "center", border: "1px solid #efefef", borderTop: "none" }}>
                                <Box sx={{ width: "40%", textAlign: "center", p: "0.3rem 0rem", height: "1.5rem", lineHeight: "1.5rem" }}>
                                    <input
                                        autoFocus
                                        placeholder="刀库名"
                                        value={addInfo.lib_name}
                                        onChange={(e) => {
                                            setAddInfo((p) => {
                                                const p_ = { ...p }
                                                p_.lib_name = e.target.value
                                                return p_
                                            })
                                        }}
                                        style={{ width: "80%", boxSizing: "border-box", padding: "0rem 0.5rem", height: "1.5rem", border: "none", textAlign: "center" }} />
                                </Box>
                                <Box sx={{ width: "30%", textAlign: "center", borderLeft: "1px solid #efefef", height: "2rem", lineHeight: "2rem" }}>
                                    <input style={{ width: "80%", boxSizing: "border-box", padding: "0rem 0.5rem", height: "1.5rem", border: "none", textAlign: "center" }} value={addInfo.location_number} onChange={(e) => {
                                        setAddInfo((p) => {
                                            const p_ = { ...p }
                                            p_.location_number = e.target.value
                                            return p_
                                        })
                                    }} />
                                </Box>
                                <Box sx={{ width: "30%", textAlign: "center", p: "0.3rem 0rem", borderLeft: "1px solid #efefef", height: "1.5rem", lineHeight: "1.5rem" }}>
                                    <CheckIcon sx={{ fontSize: "1rem", color: "green" }} onClick={() => { handleClickAddToolLib() }} />
                                    <ClearIcon sx={{ fontSize: "1rem", ml: "0.5rem", color: "red" }} onClick={() => { setAddMode(false) }} />
                                </Box>
                            </Box>
                            :
                            null
                    }
                    <Box sx={{ maxHeight: "20rem", overflow: "auto", scrollbarWidth: "none" }}>
                        {
                            toolLibs.length == 0 ? null : toolLibs.map((t: any, i) => {
                                return (
                                    <Box key={i} sx={{ display: "flex", alignItems: "center", border: "1px solid #efefef", borderTop: "none" }}>
                                        <Box sx={{ width: "40%", textAlign: "center" }}>
                                            <input style={{ width: "90%", border: "none", textAlign: "center" }} value={t.name} onChange={handleChangeToolLib('name', i)} />
                                        </Box>
                                        <Box sx={{ width: "30%", textAlign: "center", borderLeft: "1px solid #efefef", height: "2rem", lineHeight: "2rem" }}>
                                            <input style={{ width: "90%", border: "none", textAlign: "center" }} value={t.max_location} onChange={handleChangeToolLib('max_location', i)} />
                                        </Box>
                                        <Box sx={{ width: "30%", textAlign: "center", p: "0.3rem 0rem", borderLeft: "1px solid #efefef", height: "1.5rem", lineHeight: "1.5rem" }}>
                                            <DeleteIcon
                                                sx={{ fontSize: "1rem", ml: "0.5rem" }}
                                                color="error"
                                                onClick={() => {
                                                    setDeleteToolLibInfo(t)
                                                    setOpenDeleteToolLibDeleteDialog(true)
                                                }} />
                                        </Box>
                                    </Box>
                                )
                            })
                        }
                    </Box>
                    <Box sx={{ border: "1px solid #efefef", borderTop: "none", textAlign: "center", p: "0.2rem 0rem", height: "1.5rem" }}>
                        <AddIcon sx={{ width: "100%", height: "1.5rem" }} onClick={() => { setAddMode(true) }} />
                    </Box>
                </Box>
            </CustomDialog>

            <CustomDialog
                dialogTitle={"刀具位置"}
                open={openConfirmToolLocationDialog}
                handleClose={() => {
                    setOpenConfirmToolLocationDialog(false)
                }}
                btnInfos={confirmToolLocationDialogBtns}>
                <Box sx={{ width: "30rem", display: "flex", alignItems: "center", justifyContent: "center", m: "0.5rem 0rem" }}>
                    <CustomKeyValue
                        keyText={"刀具位置"}
                        value={newToolLocation}
                        width="15rem"
                        selectOptions={toolLibs.map((t: any) => t.name)}
                        keyWidth={30} sx={{ ml: "1rem" }}
                        handleOnchange={(e) => { setNewToolLocation(e.target.value) }} />
                </Box>
            </CustomDialog>

            <CustomDialog
                dialogTitle={"复制刀具库配置"}
                open={openCopyToolLibSetup}
                handleClose={() => {
                    setOpenCopyToolLibSetup(false)
                }}
                btnInfos={copyToolLibSetupBtns}>
                <Box>
                    <Box sx={{ width: "35rem", display: "flex", alignItems: "center", justifyContent: "center", m: "0.5rem 0rem" }}>
                        <Box>复制</Box>
                        <Select
                            value={sourceLib}
                            size="small"
                            sx={{
                                fontSize: "0.85rem",
                                background: "white",
                                borderRadius: "0rem",
                                height: "1.35rem",
                                ml: "0.5rem",
                                width: "15rem"
                            }}
                            onChange={(e) => { setSourceLib(e.target.value) }} >
                            {
                                toolLibSelect.map((option, index) => {
                                    return (<MenuItem key={index} value={option} sx={{ fontSize: "0.85rem" }}>{option}</MenuItem>)
                                })
                            }
                        </Select>
                        <Box sx={{ m: "0rem 0.5rem" }}>到</Box>
                        <Select
                            value={targetLib}
                            size="small"
                            sx={{
                                fontSize: "0.85rem",
                                background: "white",
                                borderRadius: "0rem",
                                height: "1.35rem",
                                width: "15rem"
                            }}
                            onChange={(e) => { setTargetLib(e.target.value) }} >
                            {
                                toolLibSelect.map((option, index) => {
                                    return (<MenuItem key={index} value={option} sx={{ fontSize: "0.85rem" }}>{option}</MenuItem>)
                                })
                            }
                        </Select>
                    </Box>
                    {
                        sourceLib && targetLib ?
                            <Box sx={{ fontSize: "0.8rem", mt: "1rem" }}>
                                <span>该操作将覆盖刀具库</span>
                                <span style={{ color: "red" }}>{targetLib}</span>
                                <span>!</span>
                            </Box>
                            : null
                    }

                </Box>
            </CustomDialog>

            <CustomDialog
                dialogTitle={""}
                open={openDeleteToolLibDeleteDialog}
                handleClose={() => {
                    setOpenDeleteToolLibDeleteDialog(false)
                }}
                btnInfos={ToolLibDeleteDialogBtns}>
                <Box sx={{ width: "35rem", mt: "1rem", fontSize: "0.9rem" }}>
                    <Box>{`是否删除刀具库： ${deleteToolLibInfo?.name}？ `}</Box>
                    {
                        deleteToolLibInfo?.cnc_infos.length === 0 ?
                            null
                            :
                            <Box sx={{ color: "red", mt: "0.5rem" }}>{`与之关联的CNC： ${deleteToolLibInfo?.cnc_infos.map((d: any) => d.name)} 的刀具库信息将被清除。`}</Box>
                    }

                </Box>
            </CustomDialog>

            <Card sx={{ mt: "1rem", height: "93.9%", p: "0rem 1rem 1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "95.1%" }}>
                        <Box sx={{ m: "0.5rem 0rem", fontSize: "0.8rem", display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Box>刀具库名:</Box>
                                <Autocomplete
                                    sx={{
                                        display: 'inline-block',
                                        '& input': {
                                            width: "20rem",
                                            bgcolor: 'background.paper',
                                            height: '1.2rem',
                                            fontSize: "0.8rem",
                                            border: "1px solid rgb(96, 96, 96)",
                                            color: (theme) =>
                                                theme.palette.getContrastText(theme.palette.background.paper),
                                        },
                                        ml: "0.3rem",
                                    }}
                                    freeSolo
                                    options={toolLibs.map(tl => tl.name)}
                                    renderInput={(params) => (
                                        <div ref={params.InputProps.ref}>
                                            <input type="text" {...params.inputProps} style={{ padding: "0rem 0.3rem" }} />
                                        </div>
                                    )}
                                    value={currentToolLibName}
                                    onChange={(e, value) => { dispatch(setCurrentToolLibName(value)) }}
                                    onBlur={(e: any) => { dispatch(setCurrentToolLibName(e.target.value)) }}
                                    renderOption={(props, option) => {
                                        const { key, ...optionProps } = props;
                                        return (
                                            <Box
                                                key={key}
                                                component="li"
                                                sx={{ fontSize: "0.8rem" }}
                                                {...optionProps}
                                            >
                                                {props.key}
                                            </Box>
                                        );
                                    }}
                                />
                            </Box>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<SearchIcon color="primary" />}
                                sx={{ height: "1.6rem", ml: "1rem" }}
                                onClick={handleReGetData('查询成功！')} >
                                {loading ? <CircularProgress size={15} sx={{ ml: "0.75rem" }} /> : "查询"}
                            </Button>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<RefreshIcon color="primary" />}
                                sx={{ height: "1.6rem", ml: "1rem" }}
                                onClick={handleReGetData('刷新成功！')} >
                                {loading ? <CircularProgress size={15} sx={{ ml: "0.75rem" }} /> : "刷新"}
                            </Button>
                        </Box>
                        <CustomTables
                            tableHeadInfo={fixtureTableHead}
                            tableData={pageToolsSetup}
                            size={"small"}
                            operateInfo={operateInfo}
                        />
                    </Box>
                    <CustomPagination
                        page={toolLibPageInfo.page}
                        count={toolLibPageInfo.pageCount}
                        onChange={(page: number) => {
                            dispatch(setToolLibPage(page))
                        }} />
                </Box>
            </Card>
        </Box>
    )
}