import { Box, Card, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import VisibilityIcon from "@mui/icons-material/Visibility"

import { useEffect, useMemo, useState } from "react";

import CustomTables, { CustomCellProps, TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { dateToStringYMDHMS } from "../../utils/date";
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import { changeCncInfo } from "../../features/cncInfo";
import { setTableDialog, setTableOperatrRow } from "../../features";
import { CustomMaterialWithList } from "../Production/unschdule";
import schedlued from "../../icons/scheduled.svg"
import exit_schdule from "../../icons/exit_schedule.svg"
import { CncInfoSerializer, PatchedCncInfoUpdateSerializer } from "../../api/api";
import { setCncPage } from "../../features/cncInfo";

export function ToolTableCellWithEye(props: CustomCellProps) {
    const cncInfo = useAppSelector(state => state.cncInfoSlice.cncInfo)

    const target = useMemo(() => {
        return cncInfo.find(c => c.name === props.row.cnc)
    }, [cncInfo])

    const error = useMemo(() => {
        if (!target || props.cellText === '订单-工序列表') return false
        return props.text > target.max_tool_count
    }, [target, props.text, props.row])

    return (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
            <Tooltip title={error ? `${props.text} 超出最大刀具数 ${target?.max_tool_count || ''}` : `刀具数 ${props.text}`} placement="top">
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box sx={{ color: error ? "red" : "black" }}>{props.text}</Box>
                </Box>
            </Tooltip>
            <VisibilityIcon sx={{ fontSize: "1rem", ml: "0.7rem", color: error ? "red" : "black" }} onClick={() => {
                props.fn(props.index)
            }} />
        </Box>
    )
}

function CustomEditIcon(props: CustomCellProps) {

    const cncInfo = useAppSelector(state => state.cncInfoSlice.cncInfo)

    const handleClickSchedule = () => {
        const data: PatchedCncInfoUpdateSerializer = {
            id: cncInfo[props.index].id,
            schedule_enable: !props.text
        }

        props.dispatch({ type: "update_cnc_info", payload: data })
    }

    return (
        <Tooltip title={!props.text ? "点击退出调度" : "点击参与调度"} placement="top">
            <img
                width={"16px"}
                onClick={handleClickSchedule}
                src={!props.text ? schedlued : exit_schdule} />
        </Tooltip>
    )
}

export default function CNCInfo() {
    const dispatch = useAppDispatch()
    const [cncName, setCncName] = useState('')
    const [cncToolLib, setCncToolLib] = useState('')
    const [cncZone, setCncZone] = useState('默认区域')
    const [cncTerminal, setCncTerminal] = useState('')
    const [cncModel, setCncModel] = useState('')
    const [maxTool, setMaxTool] = useState(1)

    const cncInfo = useAppSelector(state => state.cncInfoSlice.cncInfo)
    const userInfo = useAppSelector(state => state.mainSlice.userInfo)
    const toolLibs = useAppSelector(state => state.systemSetupSlice.toolLibsSetup)
    const modelData = useAppSelector(state => state.cncInfoSlice.modelData)
    const zoneData = useAppSelector(state => state.cncInfoSlice.zoneData)
    const tableOperatrRow = useAppSelector(state => state.mainSlice.tableOperatrRow)
    const pageInfo = useAppSelector(state => state.cncInfoSlice.pageInfo)

    const pageCncInfo = useMemo(() => {
        const list: any = []
        cncInfo.forEach((c: any) => {
            const data = {
                name: c.name,
                max_tool_count: c.max_tool_count,
                cnc_model: `${c.manufacturer} - ${c.model}`,
                zone: c.zone,
                terminal: c.terminal,
                tools: c.tool_list.length,
                toolLib: c?.tool_lib?.name || '',
                schedule_enable: c.schedule_enable,
                operations: null
            }

            list.push(data)
        })
        return list
    }, [cncInfo])

    const handleUpdateCncInfo = (index: number) => {
        const modelInfo: any = modelData.find(m => m.manufacturer === cncInfo[index].manufacturer.trim() && m.model === cncInfo[index].model.trim())
        const toolLibInfo: any = toolLibs.find(t => t.name === cncInfo[index].tool_lib.name)
        const data: PatchedCncInfoUpdateSerializer = {
            id: cncInfo[index].id,
            zone: cncInfo[index].zone,
            terminal: cncInfo[index].terminal,
            model: modelInfo.id,
            max_tool_count: cncInfo[index].max_tool_count,
            tool_lib: toolLibInfo.id
        }

        dispatch({ type: "update_cnc_info", payload: { ...data, query: { limit: pageInfo.pageLimited, page: pageInfo.page } } })
    }

    const onClickAddCncInfo = () => {
        const user: any = userInfo
        const newManufacturer = cncModel.split('-')[0]
        const newModel = cncModel.split('-')[1]
        const modeInfo: any = modelData.find(m => m.manufacturer === newManufacturer && m.model === newModel)
        const cncToolLibInfo: any = toolLibs.find(c => c.name === cncToolLib)

        if (!cncName || !cncToolLibInfo || !cncZone || !cncTerminal || !modeInfo) {
            const errMsg = !cncName ? 'CNC名称不能为空！' : !cncToolLibInfo ? "刀具库直径不能为空！" : !cncZone ? "区域不能为空！" : "CNC模型不能为空！"
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: errMsg, type: "error" } })
            return
        }

        const data: CncInfoSerializer = {
            name: cncName,
            max_tool_count: maxTool,
            tool_lib: cncToolLibInfo.id,
            zone: cncZone,
            terminal: cncTerminal,
            model: modeInfo.id,
            schedule_enable: false,
            state: "pending",
            created_time: dateToStringYMDHMS(new Date()),
            creator: user.id
        }

        dispatch({ type: "add_cnc_info", payload: { ...data, query: { limit: pageInfo.pageLimited, page: pageInfo.page } } })
    }

    useEffect(() => {
        dispatch({ type: "get_zone_info", payload: { limited: pageInfo.pageLimited, page: pageInfo.page } })
        dispatch({ type: "get_terminal_info", payload: { limited: pageInfo.pageLimited, page: pageInfo.page } })
        dispatch({ type: "get_model_info", payload: { limited: pageInfo.pageLimited, page: pageInfo.page } })
        dispatch({ type: "get_tool_libs_info" })
    }, [])

    useEffect(() => {
        const query = {
            limit: pageInfo.pageLimited,
            page: pageInfo.page
        }

        dispatch({ type: "get_cnc_info", payload: query })
    }, [pageInfo.page])

    useEffect(() => {
        if (toolLibs.length === 0) return
        setCncToolLib(toolLibs[0].name)
    }, [toolLibs])

    useEffect(() => {
        if (zoneData.length === 0) return
        setCncZone(zoneData[0].name)
    }, [zoneData])

    useEffect(() => {
        if (modelData.length === 0) return
        setCncModel(modelData[0].manufacturer + '-' + modelData[0].model)
    }, [modelData])

    const cncInfoTableHead: TableHeadItem[] = [
        {
            text: "CNC名称", deleteConfirm: true, showOnEditTitle: true
        },
        {
            text: "最大刀数",
            deleteConfirm: true,
            showOnEditTitle: true,
            editable: true,
            fn: (item: any) => {
                dispatch(changeCncInfo({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }
        },
        {
            text: "CNC型号",
            editable: true,
            deleteConfirm: true,
            editType: "select",
            editSelectOptions: modelData.map(m => m.manufacturer + ' - ' + m.model),
            fn: (item: any) => {
                dispatch(changeCncInfo({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }
        },
        {
            text: "区域",
            editable: true,
            editType: "select",
            editSelectOptions: zoneData.map(z => z.name),
            fn: (item: any) => {
                dispatch(changeCncInfo({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        {
            text: "终端ID",
            editable: true,
            fn: (item: any) => {
                dispatch(changeCncInfo({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        {
            text: "刀具", customElement: ToolTableCellWithEye, fn: (index: any) => {
                dispatch(setTableDialog({
                    open: true,
                    title: "刀具列表",
                    content: CustomMaterialWithList,
                    btns: [],
                    data: cncInfo[index].tool_list,
                    max_tool_count: cncInfo[index].max_tool_count
                }))
            }
        },
        {
            text: '刀具库',
            editable: true,
            editType: 'select',
            editSelectOptions: toolLibs.map(t => t.name),
            fn: (item: any) => {
                dispatch(changeCncInfo({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        {
            text: "参与调度", customElement: CustomEditIcon, fn: () => {

            }
        },
        {
            text: "操作"
        }
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "编辑数据",
                fn: (index: number) => {
                    if (tableOperatrRow === null) {
                        dispatch(setTableOperatrRow(index))
                    } else {
                        dispatch(setTableOperatrRow(null))
                        handleUpdateCncInfo(index)
                    }
                },
                element: <EditIcon color="primary" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "编辑CNC信息"
            },
            {
                tooltip: "删除数据",
                fn: (i: number) => { dispatch({ type: "delete_cnc_info", payload: { id: cncInfo[i].id, query: { limit: pageInfo.pageLimited, page: pageInfo.page } } }) },
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "删除CNC信息"
            }
        ]
    }

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue
                    keyText={"CNC名称"}
                    value={cncName}
                    handleOnchange={(e) => { setCncName(e.target.value) }} keyWidth={30}
                    width="15rem" />
                <CustomKeyValue
                    keyText={"刀具库"}
                    value={cncToolLib}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    type="select"
                    selectOptions={toolLibs.map(t => t.name || '')}
                    handleOnchange={(e) => { setCncToolLib(e.target.value) }}
                    width="13rem" />
                <CustomKeyValue
                    keyText={"最大刀数"}
                    value={maxTool}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    type="number"
                    handleOnchange={(e) => { setMaxTool(e.target.value) }}
                    width="15rem" />
                <CustomKeyValue
                    keyText={"区域"}
                    value={cncZone}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    type="select"
                    selectOptions={zoneData.map(z => z.name)}
                    handleOnchange={(e) => { setCncZone(e.target.value) }}
                    width="15rem" />
                <CustomKeyValue
                    keyText={"终端ID"}
                    value={cncTerminal}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    handleOnchange={(e) => { setCncTerminal(e.target.value) }}
                    width="15rem" />
                <CustomKeyValue
                    keyText={"CNC模型"}
                    value={cncModel}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    type="select"
                    selectOptions={modelData.map(m => m.manufacturer + '-' + m.model)}
                    handleOnchange={(e) => { setCncModel(e.target.value) }}
                    width="15rem" />
                <CustomButton
                    tooltipText={"点击添加夹具信息"}
                    buttonText={"添加"}
                    handle={() => { onClickAddCncInfo() }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ p: "1rem", mt: "1rem", height: "90.2%" }}>
                <Box sx={{ height: "95%" }}>
                    <CustomTables
                        tableHeadInfo={cncInfoTableHead}
                        tableData={pageCncInfo}
                        ceilWidth={[15, 10, 15, 10, 20, 10, 10, 10]}
                        size={"small"}
                        operateInfo={operateInfo} />
                </Box>
                <CustomPagination
                    page={pageInfo.page}
                    count={pageInfo.pageCount}
                    onChange={(page: number) => {
                        dispatch(setCncPage(page))
                    }} />
            </Card>

        </Box>
    )
}