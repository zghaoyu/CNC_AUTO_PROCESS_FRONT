import { Box, Card, Checkbox, CircularProgress, Autocomplete, TextField } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import DownloadIcon from "@mui/icons-material/Download"
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import EditIcon from "@mui/icons-material/Edit"
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { dateToStringYMD } from "../../utils/date";
import CustomKeyValue, { FilterOption } from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import { CustomMaterialWithList, StateCell } from "./unschdule";
import { CustomMaterialWithListProps, setCloseTableDialog, setLoading, setTableDialog } from "../../features";
import CustomDialog, { CustomDialogBtnInfo } from "../../component/CustomDialog";
import { CombinationList, PatchedCombinationListUpdate } from "../../api/api";
import theme from "../../theme";
import { setCombinationPage, setCombinationQueryEndTime, setCombinationQueryStartTime, setCurrentDetail, setQueryCnc } from "../../features/orderCombinations";
import { exportToPDF } from "./PDF";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";
import CustomTables from "../../component/CustomTables";
import { ToolTableCellWithEye } from "../CNC/cncInfo";
import CustomPagination from "../../component/CustomPagination";
import { setAllProcessList } from "../../features/production";
import axios from "axios";
import { baseUrl } from "../../api";
import { groupBy, groupByTwoKeys } from "../../utils/arrayFN";

interface CombinationInfo {
    id: string;
    value: string
}

interface EditCombinationInfo {
    open: boolean,
    id: number;
    orders: any;
    cnc: string;
    tools: any[],
    update_list: any[],
    program_tool_info: any,
    total_cycle_time: string,
    create_time: string
}

export function CustomOrderAndProcessWithList(props: CustomMaterialWithListProps) {
    return (
        <Box sx={{ fontSize: "0.85rem", width: "35rem" }}>
            <Box sx={{ display: "flex", alignItems: 'center', width: "100%", border: "1px solid #efefef" }}>
                <Box sx={{ width: "40%", padding: "0.6rem 0.5rem" }}>订单ID</Box>
                <Box sx={{ width: "30%", borderLeft: "1px solid #efefef", padding: "0.6rem 0.5rem" }}>工序ID</Box>
                <Box sx={{ width: "30%", borderLeft: "1px solid #efefef", padding: "0.6rem 0.5rem" }}>图纸ID</Box>
            </Box>
            {
                props.list.map((item: string, index: number) => {
                    const order_id = item.split('-')[0]
                    const process_id = item.split('-')[1]
                    const draw_id = item.split('-')[2]
                    return (
                        <Box key={index} sx={{ display: "flex", alignItems: 'center', width: "100%", border: "1px solid #efefef", borderTop: "0px solid #efefef" }}>
                            <Box sx={{ width: "40%", padding: "0.6rem 0.5rem" }}>{order_id}</Box>
                            <Box sx={{ width: "30%", borderLeft: "1px solid #efefef", padding: "0.6rem 0.5rem" }}>{process_id}</Box>
                            <Box sx={{ width: "30%", borderLeft: "1px solid #efefef", padding: "0.6rem 0.5rem" }}>{draw_id}</Box>
                        </Box>
                    )
                })
            }
        </Box>
    )
}

export default function Schedule() {
    const dispatch = useAppDispatch()

    const pdfRef = useRef(null);

    const [toolListDialog, setToolListDialog] = useState(false)
    const [downloadFileDialog, setDownloadFileDialog] = useState(false)
    const [downLoadToolList, setDownloadToolList] = useState<any[]>([])
    const [currentCombination, setCurrentCombination] = useState<any>()
    const [editInfo, setEditInfo] = useState<EditCombinationInfo>({
        open: false,
        id: 0,
        orders: [],
        cnc: '',
        tools: [],
        update_list: [],
        program_tool_info: {},
        total_cycle_time: '',
        create_time: ''
    })
    const [selectedDownFiles, setSelectedDownFiles] = useState<any[]>([])
    const [optionPage, setOptionPage] = useState(1)
    const [simpleToolList, setSimpleToolList] = useState(false)
    const [currrentEditOrderId, setCurrentEditOrderId] = useState<string>('')

    const orderCombinations = useAppSelector(state => state.orderCombination.orderCombinations)
    const selectCncOptions = useAppSelector(state => state.cncInfoSlice.selectCncOptions)
    const selectOrderOptions = useAppSelector(state => state.orderSlice.selectOrderOptions)
    const pageInfo = useAppSelector(state => state.orderCombination.pageInfo)
    const cncPageInfo = useAppSelector(state => state.cncInfoSlice.pageInfo)
    const orderPageInfo = useAppSelector(state => state.orderSlice.pageInfo)
    const loading = useAppSelector(state => state.mainSlice.loading)
    const allProcessList = useAppSelector(state => state.productionSlice.allProcessList)
    const currentCombinationDetail = useAppSelector(state => state.orderCombination.currentDetail)

    const queryData: any = useMemo(() => {
        const targetCnc = selectCncOptions.find(c => c.name === pageInfo.queryCnc)
        return {
            endTime: dateToStringYMD(pageInfo.queryEndTime),
            limit: pageInfo.pageLimited,
            page: pageInfo.page,
            startTime: dateToStringYMD(pageInfo.queryStartTime),
            cncId: targetCnc?.id
        }
    }, [pageInfo.page, pageInfo.queryStartTime, pageInfo.queryEndTime, pageInfo.queryCnc])

    const pageOrderCombinations = useMemo(() => {
        return orderCombinations.map((combination: any, index) => {
            return {
                id: combination.id,
                cnc: combination.cnc_info.name,
                total_cycle_time: Number(combination.total_cycle_time).toFixed(2),
                toolLib: combination.cnc_info.tool_lib,
                tools: combination.tool_list.tool_list.length,
                orders: combination.order_info.length,
                state: combination.state,
                create_time: combination.create_time,
                operations: null
            }
        })
    }, [orderCombinations])

    const selectOrderList: FilterOption[] = useMemo(() => {
        const list: FilterOption[] = []

        selectOrderOptions.forEach(o => {
            if (!list.find(l => l.text === o.order_id)) {
                list.push({ disabled: o.state === '已组合' || false, text: o.order_id })
            }
        })

        return list

    }, [selectOrderOptions])

    const pdf_tool_info = useMemo(() => {
        let data: Record<any, any> = {}
        Object.keys(editInfo.program_tool_info).forEach((k) => {
            const d = editInfo.program_tool_info[k].map((t: any) => ({
                ...t,
                location: editInfo.tools.find(t_ => t_.name === t.alias)?.location
            }))

            data[k] = d
        })

        return data
    }, [editInfo])

    const handleSavePDFFile = async () => {
        dispatch(setLoading(true))
        await exportToPDF(downLoadToolList, editInfo, pdf_tool_info)
        dispatch(setLoading(false))
    }

    const updateCombination = () => {
        let err = ''
        const target_cnc = selectCncOptions.find(c => c.name === editInfo.cnc)
        console.log('eeeee',editInfo.cnc)
        console.log('ttttt',selectCncOptions)
        const list: any[] = []

        if (!target_cnc) err = '未找到对应CNC！'

        editInfo.orders.forEach((o: any) => {
            const existed = list.find(l => l === o.id)
            if (existed) return

            if (o.id) {
                list.push(o.id)
            } else {
                const target = selectOrderOptions.find(s => s.order_id == o.order_id && s.process_id === o.process_id)
                if (!target) err = err + '未找到' + o.order_id + 'uuid'
                list.push(target?.id)
            }
        })

        const data: PatchedCombinationListUpdate = {
            id: editInfo.id,
            cnc_info_id: target_cnc?.id,
            production_order_id_list: list
        }
        console.log(data)
        if (err) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: err, type: "error" } })
            return
        } else {
            const token = sessionStorage.getItem('token')
            axios.patch(`${baseUrl}/combination_list/`, data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }).then(res => {
                dispatch({ type: "get_order_combinations", payload: { ...queryData, showSnackBar: '操作成功！' } })
            }).catch((err) => {
                dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '操作失败！', type: "error" } })
            })
        }

        setEditInfo((info) => {
            return {
                ...info,
                open: false
            }
        })

        setCurrentEditOrderId('')
    }

    const handleChangeToSimpleToolList = () => {
        setSimpleToolList(!simpleToolList)

        setDownloadToolList((p) => {
            if (!simpleToolList) return p.filter(d => d.is_in_program)
            const list: any[] = []
            p.forEach(p_ => {
                editInfo.tools.forEach(e => {
                    if (p_.type === e.type && p_.diameter === e.diameter) list.push(p_)
                })
            })
            return list
        })
    }

    const editCombination = (index: number) => {
        const data = orderCombinations.find(o => o.id === pageOrderCombinations[index].id)
        if (!data) return
        setEditInfo({
            open: true,
            id: data.id,
            orders: data.order_info,
            cnc: data.cnc_info.name,
            tools: data.tool_list.tool_list,
            update_list: data.tool_list.changed_tool_list,
            program_tool_info: data.tool_list.program_tool_info,
            total_cycle_time: data.total_cycle_time,
            create_time: data.create_time
        })
    }

    const deleteCombination = (index: number) => {
        const target = orderCombinations.find(o => o.id === pageOrderCombinations[index].id)
        if (target) {
            dispatch({ type: "delete_order_combinations", payload: { data: target.id, query: queryData } })
        } else {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未找到组合订单！', type: "error" } })
        }
    }

    const productionPageChange = (page: number) => {
        dispatch(setCombinationPage(page))
    }

    const handleDownloadConfirm = () => {
        let info = ''
        selectedDownFiles.forEach(f => {
            if (!f.selected) return
            info = info === '' ? f.order_id + '-' + f.process_id : info + ',' + f.order_id + '-' + f.process_id
        })

        dispatch(setLoading(true))

        if (currentCombination) dispatch({ type: "download_combinations_file", payload: { id: currentCombination.id, data: info, query: queryData } })
    }

    const handleCheckTool = (index: number) => {
        const target = orderCombinations.find(o => o.id === pageOrderCombinations[index].id)
        dispatch(setTableDialog({
            open: true,
            title: "刀具列表",
            content: CustomMaterialWithList,
            btns: [],
            data: target.tool_list.tool_list
        }))

    }

    const handleCheckOrderProcess = (index: number) => {
        const target = orderCombinations.find(o => o.id === pageOrderCombinations[index].id)

        dispatch(setTableDialog({
            open: true,
            title: "订单-工序列表",
            content: CustomOrderAndProcessWithList,
            btns: [],
            data: target.order_info.map((o: any) => `${o.order_id} - ${o.process_id} - ${o.drawing_id}`)
        }))
    }

    const handleDownloadFile = (i: number) => {
        const data_ = pageOrderCombinations[i]
        const data = orderCombinations.find(o => o.id === data_.id)
        if (data) dispatch({ type: 'get_combination_detail', payload: data.id })
    }

    const handleDownloadProgramFile = (i: number) => {
        const data_ = pageOrderCombinations[i]
        const data = orderCombinations.find(o => o.id === data_.id)
        setCurrentCombination({
            id: data.id,
            orders: data.order_info,
            cnc: data.cnc,
            tools: data.tool_list.tool_list,
            total_cycle_time: data.total_cycle_time,
            create_time: data.create_time
        })
        setDownloadFileDialog(true)
    }

    const handleChooseDownloadFile = (i: number) => () => {
        setSelectedDownFiles((p) => {
            const p_ = [...p]
            p_.splice(i, 1, { ...p_[i], selected: !p_[i].selected })
            return p_
        })
    }

    const handleChangeEditOrder = (index: number) => (e: any) => {
        dispatch({ type: "matchinOrderNames", payload: e.target.value })

        const disabledItem = selectOrderList.find(p => p.text === e.target.value)
        if (disabledItem?.disabled) return

        setEditInfo((p) => {
            const list = [...p.orders]
            const order = e.target.value
            list.splice(index, 1, { ...list[index], order_id: order, id: "" })

            return {
                ...p,
                orders: list
            }
        })

    }

    const handleGetOrderProcess = (e: any) => {
        setCurrentEditOrderId(e.target.value)
    }

    const handleChangeEditProcess = (index: number) => (e: any) => {
        setEditInfo((p) => {
            const list = [...p.orders]
            const process = e.target.value
            list.splice(index, 1, { ...list[index], process_id: process })
            return {
                ...p,
                orders: list
            }
        })
    }

    const deleteOrderProcess = (index: number) => () => {
        setEditInfo((p) => {
            const list = [...p.orders]
            list.splice(index, 1)

            return {
                ...p,
                orders: list
            }
        })
    }

    const addOrderProcess = () => {
        setEditInfo((p) => {
            const list = [...p.orders]
            list.push({ order_id: '', process_id: '' })
            return {
                ...p,
                orders: list
            }
        })
    }

    const handleGetData = () => {
        if (loading) return
        dispatch({ type: "get_order_combinations", payload: { ...queryData, showSnackBar: '查询成功！' } })
        dispatch(setLoading(true))
    }

    const handleCloseUpdateCombinaionDialog = () => {
        setEditInfo((info) => { return { ...info, open: false } })
        setCurrentEditOrderId('')
        dispatch({ type: "getOrderNames", payload: { limit: orderPageInfo.pageLimited, page: 1 } })
    }

    const moveUpCombination = (i: number) => {
        const curr = pageOrderCombinations[i]
        const pre = i === 0 ? undefined : pageOrderCombinations[i - 1]
        if (!pre) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '第一个组合无法上移', type: "error" } })
            return
        }

        dispatch({ type: "update_combination_seq_id", payload: { data: { source: curr.id, target: pre.id }, query: queryData } })
    }

    const moveDownCombination = (i: number) => {
        const curr = pageOrderCombinations[i]
        const next = pageOrderCombinations[i + 1]
        if (!next) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '最后一个组合无法下移', type: "error" } })
            return
        }

        dispatch({ type: "update_combination_seq_id", payload: { data: { source: curr.id, target: next.id }, query: queryData } })
    }

    useEffect(() => {
        dispatch({ type: "get_cnc_names" })
    }, [])

    useEffect(() => {
        dispatch({ type: "get_order_combinations", payload: queryData })
    }, [queryData.page])

    useEffect(() => {
        const query = {
            limit: cncPageInfo.pageLimited,
            page: cncPageInfo.page
        }

        dispatch({ type: "get_cnc_info", payload: query })
    }, [cncPageInfo])

    useEffect(() => {
        if (!currentCombination) return
        const list: any[] = []
        currentCombination.orders.forEach((o: any) => {
            const data = { order_id: o.order_id, process_id: o.process_id, selected: true }
            list.push(data)
        })

        setSelectedDownFiles(list)
    }, [currentCombination])

    useEffect(() => {
        dispatch({ type: "getOrderNames", payload: { limit: orderPageInfo.pageLimited, page: 1 } })
    }, [orderPageInfo])

    useEffect(() => {
        dispatch(setAllProcessList([]))
        if (currrentEditOrderId === '') return

        dispatch({ type: "get_allprocess_ids", payload: currrentEditOrderId })
    }, [currrentEditOrderId])

    useEffect(() => {
        if (!currentCombinationDetail) return
        const data = { ...currentCombinationDetail as any } as any
        const down_tool_list: any[] = []
        data.tool_list.tool_list.forEach((t: any) => {
            let tool = { ...t }
            const updated = data.tool_list.changed_tool_list.find((u: any) => u[1] === t.location)
            if (updated) {
                tool.name = `*${tool.name}`
            }

            down_tool_list.push(tool)
        })
        setDownloadToolList(down_tool_list)

        setToolListDialog(true)
        setEditInfo({
            open: false,
            id: data.id,
            orders: data.order_info,
            cnc: data.cnc_info.name,
            tools: data.tool_list.tool_list,
            update_list: data.tool_list.changed_tool_list,
            program_tool_info: data.tool_list.program_tool_info,
            total_cycle_time: data.total_cycle_time,
            create_time: data.create_time
        })

        return () => {
            dispatch(setCurrentDetail(null))
        }
    }, [currentCombinationDetail])

    const downloadFileBtns: CustomDialogBtnInfo[] = [
        {
            text: loading ? <CircularProgress sx={{ color: "white" }} size={20} /> : "确认",
            handle: handleDownloadConfirm
        },
        {
            text: "取消",
            handle: () => { setDownloadFileDialog(false) }
        }
    ]

    const fileTableHead = [
        { text: "序号", deleteConfirm: true },
        { text: "CNC", deleteConfirm: true },
        { text: "加工时间(min)", deleteConfirm: true },
        { text: "刀具库" },
        { text: "刀具数", customElement: ToolTableCellWithEye, fn: handleCheckTool },
        { text: "订单-工序列表", customElement: ToolTableCellWithEye, fn: handleCheckOrderProcess },
        { text: "状态", customElement: StateCell, deleteConfirm: true },
        { text: "组合时间" },
        { text: "操作" }
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "下载刀具文件",
                fn: handleDownloadFile,
                element: <PictureAsPdfIcon color='primary' sx={{ fontSize: "1.2rem" }} />
            },
            {
                tooltip: "下载程序文件",
                fn: handleDownloadProgramFile,
                element: <DownloadIcon color='primary' sx={{ fontSize: "1.2rem" }} />
            },
            {
                tooltip: "修改组合",
                fn: (i: number) => { editCombination(i) },
                element: <EditIcon color='primary' sx={{ fontSize: "1.2rem" }} />
            },
            {
                tooltip: "删除组合",
                fn: (i: number) => { deleteCombination(i) },
                element: <DeleteIcon color='error' sx={{ fontSize: "1.2rem" }} />
            }
            // {
            //     tooltip: "上移",
            //     fn: (i: number) => { moveUpCombination(i) },
            //     element: <ArrowUpwardIcon color='primary' sx={{ fontSize: "1.2rem" }} />
            // },
            // {
            //     tooltip: "下移",
            //     fn: (i: number) => { moveDownCombination(i) },
            //     element: <ArrowDownwardIcon color='primary' sx={{ fontSize: "1.2rem" }} />
            // }
        ]
    }

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ width: "100%", display: "flex", alignItems: "center", mb: "1rem" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <CustomDateTimePicker
                        title="查询开始日期"
                        keyWidth={40}
                        mode="ymd"
                        date={pageInfo.queryStartTime}
                        handleDateChange={(d) => { dispatch(setCombinationQueryStartTime(d)) }} />
                    <Box sx={{ m: "0rem 0.5rem", fontSize: "0.85rem" }}>至</Box>
                    <CustomDateTimePicker
                        title="查询结束日期"
                        keyWidth={40}
                        mode="ymd"
                        date={pageInfo.queryEndTime}
                        handleDateChange={(d) => { dispatch(setCombinationQueryEndTime(d)) }} />
                </Box>
                <CustomKeyValue
                    type="autocomplete"
                    selectOptions={selectCncOptions.map(c => c.name)}
                    keyWidth={35}
                    width="18rem"
                    keyText={'CNC'}
                    value={pageInfo.queryCnc}
                    handleOnblur={(e) => { dispatch(setQueryCnc(e.target.value)) }}
                    sx={{ ml: "1rem" }} />
                <CustomButton
                    tooltipText={"查询"}
                    buttonText={"查询"}
                    showLoading={true}
                    handle={handleGetData}
                    sx={{ ml: "1rem" }}
                    variant={"contained"} />
            </Box>
            <Card sx={{ padding: "1rem", height: "90.2%" }}>
                <Box sx={{ height: "96.1%" }}>
                    <CustomTables
                        size={"small"}
                        tableHeadInfo={fileTableHead}
                        tableData={pageOrderCombinations}
                        operateInfo={operateInfo}
                        ceilWidth={[5, 10, 10, 10, 10, 10, 10, 15, 20]} />
                </Box>
                <CustomPagination
                    page={pageInfo.page}
                    count={pageInfo.pageCount}
                    onChange={productionPageChange} />
            </Card>

            <CustomDialog
                dialogTitle={"刀具清单"}
                open={toolListDialog}
                handleClose={() => {
                    setToolListDialog(false)
                    setSimpleToolList(false)
                }}
                maxWidth="lg"
                btnInfos={[
                    {
                        text: loading ? <CircularProgress sx={{ color: "white" }} size={20} /> : "确认",
                        handle: () => { handleSavePDFFile() }
                    },
                    {
                        text: "关闭",
                        handle: () => {
                            setToolListDialog(false)
                            setSimpleToolList(false)
                        }
                    }
                ]}>
                <Box sx={{ width: "60rem", maxHeight: "40rem", overflow: "auto", scrollbarWidth: "none", padding: "0rem 1rem " }} ref={pdfRef}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <Box>
                            <Box sx={{ mb: "0.5rem" }}>{`序号: ${editInfo.id}`}</Box>
                            <Box sx={{ mb: "0.5rem" }}>{`CNC: ${editInfo.cnc}`}</Box>
                            <Box sx={{ mb: "0.5rem" }}>{`加工时长: ${editInfo.total_cycle_time ? Number(editInfo.total_cycle_time).toFixed(2) : editInfo.total_cycle_time}`}</Box>
                            <Box sx={{ mb: "0.5rem" }}>{`创建时间: ${editInfo.create_time}`}</Box>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Checkbox checked={simpleToolList} onChange={() => { handleChangeToSimpleToolList() }} />
                            <Box>只显示使用到的刀具</Box>
                        </Box>
                    </Box>
                    <Box>订单-工序列表</Box>
                    {
                        editInfo.orders.map((o: any, i: number) => {
                            return <Box key={i} sx={{ fontSize: '1rem', textAlign: 'left', fontFamily: 'LocalSimHei', mt: "0.5rem" }}>{`${o.order_id} - ${o.process_id} - ${o.drawing_id}`}</Box>
                        })
                    }
                    <Box sx={{ fontSize: "0.9rem", display: "flex", alignItems: 'center', width: "100%", borderTop: '1px solid #efefef', borderBottom: '1px solid #efefef', mt: "0.5rem" }}>
                        <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>序号</Box>
                        <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀号</Box>
                        <Box sx={{ width: "15%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀具名称</Box>
                        <Box sx={{ width: "15%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀具类型</Box>
                        <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀具直径</Box>
                        <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>安装长度</Box>
                        <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>避位长度</Box>
                        <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>最大深度</Box>
                        <Box sx={{ width: "15%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>是否为标准刀具</Box>
                    </Box>
                    {
                        downLoadToolList.map((t: any, i: number) => {
                            const max_z = t.max_z === null || t.max_z === undefined ? '暂无' : t.max_z
                            return (
                                <Box key={i} sx={{ fontSize: "0.9rem", display: "flex", alignItems: 'center', width: "100%", borderBottom: '1px solid #efefef' }}>
                                    <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{i + 1}</Box>
                                    <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.location}</Box>
                                    <Box sx={{ width: "15%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', color: t.name.startsWith("*") ? "red" : "black" }}>{t.name}</Box>
                                    <Box sx={{ width: "15%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.type}</Box>
                                    <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.diameter}</Box>
                                    <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.length || '暂无'}</Box>
                                    <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.avoid_length || '暂无'}</Box>
                                    <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{max_z}</Box>
                                    <Box sx={{ width: "15%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>{t.is_non_std ? '非标准刀具' : '标准刀具'}</Box>
                                </Box>
                            )
                        })
                    }
                    <Box>
                        {Object.keys(editInfo.program_tool_info).map((p, i) => {
                            const data = editInfo.program_tool_info[p]
                            return (
                                <Box key={p}>
                                    <Box sx={{ fontSize: '1rem', textAlign: 'left', fontFamily: 'LocalSimHei', mt: "1rem" }}>{`${p}`}</Box>
                                    <Box sx={{ fontSize: "0.9rem", display: "flex", alignItems: 'center', width: "100%", borderBottom: '1px solid #efefef', borderTop: '1px solid #efefef', mt: "0.5rem" }}>
                                        <Box sx={{ width: "40%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀名称</Box>
                                        <Box sx={{ width: "30%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>旧刀号</Box>
                                        <Box sx={{ width: "30%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>新刀号</Box>
                                    </Box>
                                    {
                                        data.map((d: any, i_: number) => {
                                            const list: any = []
                                            downLoadToolList.forEach(d => {
                                                const u_d = editInfo.update_list.find(u => u[1] === d.location)
                                                const newData = {
                                                    ...d,
                                                    name: u_d ? u_d[0] : d.name

                                                }
                                                list.push(newData)
                                            })

                                            let location = editInfo.tools.find((l: any) => l.name === d.alias)
                                            return (
                                                <Box key={`${i}-${i_}`} sx={{ fontSize: "0.9rem", display: "flex", alignItems: 'center', width: "100%", borderBottom: '1px solid #efefef' }}>
                                                    <Box sx={{ width: "40%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', color: d.name.startsWith("*") ? "red" : "black" }}>{d.alias}</Box>
                                                    <Box sx={{ width: "30%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{d.tool_number}</Box>
                                                    <Box sx={{ width: "30%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>{location?.location}</Box>
                                                </Box>
                                            )
                                        })
                                    }
                                </Box>
                            )
                        })
                        }
                    </Box>
                </Box>
            </CustomDialog>

            <CustomDialog
                dialogTitle={"修改组合数据"}
                open={editInfo?.open || false}
                handleClose={handleCloseUpdateCombinaionDialog}
                btnInfos={[
                    { text: '确认', handle: updateCombination },
                    { text: "取消", handle: handleCloseUpdateCombinaionDialog }
                ]} >
                <Box sx={{ width: "35rem" }}>
                    <Box sx={{ fontSize: "0.9rem" }}>
                        <Box>{`序号： ${editInfo.id}`}</Box>
                        <Box>{`组合时间： ${editInfo.create_time}`}</Box>
                        <Box>{`加工时间(min)： ${Number(editInfo.total_cycle_time).toFixed(2)}`}</Box>
                    </Box>
                    <Box sx={{ fontSize: "1rem", width: "100%", mt: "1rem" }}>
                        <Box sx={{ mb: "0.5rem" }}>CNC信息</Box>
                        <CustomKeyValue
                            type="autocomplete"
                            selectOptions={selectCncOptions.map(c => c.name)}
                            keyWidth={20}
                            width="35rem"
                            keyText={'CNC'}
                            value={editInfo.cnc}
                            handleOnchange={(e) => { dispatch({ type: "matching_cnc", payload: e.target.value }) }}
                            handleOnblur={(e) => {
                                setEditInfo((p) => {
                                    let p_ = { ...p }
                                    p_.cnc = e.target.value
                                    return p_
                                })
                            }}
                            sx={{ mb: "1rem" }} />

                        <Box sx={{ width: "100%", display: "flex", alignItems: "center", borderTop: "1px solid #efefef", borderBottom: "1px solid #efefef", fontSize: "0.9rem", borderLeft: "1px solid #efefef" }}>
                            <Box sx={{ width: "40%", height: "2rem", lineHeight: "2rem", textAlign: "left", borderRight: "1px solid #efefef", p: "0 0.5rem" }}>订单</Box>
                            <Box sx={{ width: "20%", height: "2rem", lineHeight: "2rem", textAlign: "center", borderRight: "1px solid #efefef", p: "0 0.5rem" }}>工序</Box>
                            <Box sx={{ width: "40%", height: "2rem", lineHeight: "2rem", textAlign: "center", borderRight: "1px solid #efefef", p: "0 0.5rem" }}>操作</Box>
                        </Box>
                        {
                            editInfo.orders.map((o: any, index: number) => {
                                return (
                                    <Box key={index} sx={{ width: "100%", height: "2rem", display: "flex", alignItems: "center", borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }} onClick={() => { setCurrentEditOrderId(o.order_id) }} >
                                        <Box sx={{ width: "40%", height: "2rem", borderRight: "1px solid #efefef", p: "0 0.5rem" }}>
                                            <Autocomplete
                                                disableClearable
                                                popupIcon={null}
                                                freeSolo
                                                sx={{
                                                    display: 'inline-block',
                                                    width: `100%`,
                                                    height: "1.5rem",
                                                    border: "none",
                                                    padding: "0rem",
                                                    '& div': {
                                                        padding: "0rem !important"
                                                    },
                                                    '& input': {
                                                        width: `100%`,
                                                        minHeight: "1.5rem",
                                                        maxHeight: "1.5rem",
                                                        bgcolor: 'background.paper',
                                                        fontSize: "0.8rem",
                                                        border: "none",
                                                        padding: "0rem !important"
                                                    }
                                                }}
                                                options={selectOrderList.map(o => o.text)}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        onChange={handleChangeEditOrder(index)}
                                                        onBlur={handleChangeEditOrder(index)}
                                                        InputProps={{
                                                            ...params.InputProps,
                                                            sx: {
                                                                height: "2rem",
                                                                width: "100%",
                                                                padding: "0rem",
                                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                    border: 'none',
                                                                },
                                                                '& .MuiOutlinedInput-notchedOutline': {
                                                                    border: 'none',
                                                                }
                                                            }
                                                        }}
                                                    />
                                                )}
                                                value={o.order_id}
                                                onBlur={handleGetOrderProcess}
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
                                        <Box sx={{ width: "20%", height: "2rem", textAlign: "center", borderRight: "1px solid #efefef", p: "0 0.5rem" }}>
                                            <Autocomplete
                                                disableClearable
                                                popupIcon={null}
                                                freeSolo
                                                sx={{
                                                    display: 'inline-block',
                                                    width: `${100}%`,
                                                    border: "none",
                                                    padding: "0rem",
                                                    height: "1.5rem",
                                                    '& div': {
                                                        padding: "0rem !important"
                                                    },
                                                    '& input': {
                                                        width: `100%`,
                                                        minHeight: "1.5rem",
                                                        maxHeight: "1.5rem",
                                                        bgcolor: 'background.paper',
                                                        fontSize: "0.8rem",
                                                        border: "none",
                                                        padding: "0rem !important",
                                                        textAlign: "center"
                                                    }
                                                }}
                                                options={allProcessList.map(o => o)}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        onChange={handleChangeEditProcess(index)}
                                                        onBlur={handleChangeEditProcess(index)}
                                                        InputProps={{
                                                            ...params.InputProps,
                                                            sx: {
                                                                height: "2rem",
                                                                width: "100%",
                                                                padding: "0rem",
                                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                    border: 'none',
                                                                },
                                                                '& .MuiOutlinedInput-notchedOutline': {
                                                                    border: 'none',
                                                                }
                                                            }
                                                        }}
                                                    />
                                                )}
                                                value={o.process_id}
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
                                        <Box sx={{ width: "40%", height: "2rem", display: "flex", alignItems: "center", justifyContent: "center", borderRight: "1px solid #efefef", p: "0 0.5rem" }}>
                                            <CustomButton
                                                tooltipText={"删除该订单-工序"}
                                                buttonText={"删除"}
                                                handle={deleteOrderProcess(index)}
                                                color={"error"}
                                                sx={{ height: "1.6rem", fontSize: "0.8rem" }}
                                                variant={"contained"} />
                                        </Box>
                                    </Box>
                                )
                            })
                        }
                        <Box sx={{ textAlign: "center", mt: "0.5rem" }}>
                            <AddIcon sx={{ fontSize: "1.3rem" }} onClick={addOrderProcess} />
                        </Box>
                    </Box>
                </Box>
            </CustomDialog>

            <CustomDialog
                dialogTitle={"下载文件"}
                open={downloadFileDialog}
                handleClose={() => { setDownloadFileDialog(false) }}
                btnInfos={downloadFileBtns}>
                <Box sx={{ width: "35rem", fontSize: "0.95rem" }}>
                    {
                        selectedDownFiles.map((f: any, i) => {
                            return (
                                <Box key={i} sx={{ display: "flex", alignItems: "center" }}>
                                    <Checkbox size="small" checked={f.selected} onChange={handleChooseDownloadFile(i)} />
                                    <Box>{`${f.order_id} - ${f.process_id}`}</Box>
                                </Box>
                            )
                        })
                    }
                </Box>
            </CustomDialog>
        </Box>
    )
}
