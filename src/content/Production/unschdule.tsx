import { Autocomplete, Box, Button, Card, CircularProgress, Grid, Popover, Tooltip } from "@mui/material";
import { styled } from "@mui/material/styles";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';

import "react-big-calendar/lib/css/react-big-calendar.css"
import "./datePickup.css"

import { useEffect, useMemo, useState } from "react";

import CustomTables, { CustomCellProps, CustomTableCheckType, OperateFnInfo } from "../../component/CustomTables";
import CustomPagination from "../../component/CustomPagination";
import CustomKeyValue from "../../component/CustomKeyValue"
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { addProduction, ProductionInterface } from "../../features/production";
import { dateToStringYMD } from "../../utils/date";
import CustomButton from "../../component/CustomButton";
import { CustomMaterialWithListProps, setLoading, setTableDialog, setTableOperatrRow } from "../../features";
import { CombinationList, ProductionOrder } from "../../api/api";
import { filterOrderListByState, setFilterMaterialType, setOrderPage, setOrderQueryDrawId, setOrderQueryEndTime, setOrderQueryOrderId, setOrderQueryStartTime } from "../../features/order";
import CustomState, { CustomStateEnum } from "../../component/CustomState";
import DatePicker from "react-datepicker";
import { api } from "../..";
import CustomDialog, { CustomDialogBtnInfo } from "../../component/CustomDialog";
import { ToolTableCellWithEye } from "../CNC/cncInfo";

export function CustomMaterialWithList(props: CustomMaterialWithListProps) {
    const std_tools = useMemo(() => {
        return props.list.filter((t: any) => !t.is_non_std)
    }, [props.list])

    const not_std_tools = useMemo(() => {
        return props.list.filter((t: any) => t.is_non_std)
    }, [props.list])
    return (
        <Box>
            <Box sx={{ fontSize: "0.85rem", fontWeight: "bold" }}>标准刀具</Box>
            <Grid container sx={{ fontSize: "0.85rem", width: "35rem" }}>
                {
                    std_tools.length === 0 ?
                        <Box sx={{ mt: "1rem" }}>暂无数据</Box>
                        : std_tools.map((item: any, index) => {
                            return (
                                <Grid key={index} size={4}>
                                    <Tooltip placement="top" title={item.name}>
                                        <Box sx={{
                                            p: "0.7rem",
                                            border: "1px solid #efefef",
                                            borderRadius: "0.3rem",
                                            m: "0.5rem",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                            textAlign: "center"
                                        }}>
                                            {item.name}
                                        </Box>
                                    </Tooltip>
                                </Grid>
                            )
                        })
                }
            </Grid>
            <Box sx={{ fontSize: "0.85rem", fontWeight: "bold", mt: "1rem" }}>非标准刀具</Box>
            <Grid container sx={{ fontSize: "0.85rem", width: "35rem" }}>
                {
                    not_std_tools.length === 0 ?
                        <Box sx={{ mt: "1rem" }}>暂无数据</Box>
                        : not_std_tools.map((item: any, index) => {
                            return (
                                <Grid key={index} size={4}>
                                    <Tooltip placement="top" title={item.name}>
                                        <Box sx={{
                                            p: "0.7rem",
                                            border: "1px solid #efefef",
                                            borderRadius: "0.3rem",
                                            m: "0.5rem",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                            textAlign: "center"
                                        }}>
                                            {item.name}
                                        </Box>
                                    </Tooltip>
                                </Grid>
                            )
                        })
                }
            </Grid>
        </Box>
    )
}

export function StateCell(props: CustomCellProps) {
    return (
        <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
            <CustomState height={"0.9rem"} text={props.text} state={props.text === "已组合" ? CustomStateEnum.running : CustomStateEnum.idle} />
        </Box>
    )
}

export function CustomPDFCell(props: CustomCellProps) {
    const [mouseDown, setmouseDown] = useState(false)
    const [mouseMove, setmouseMove] = useState(false)

    const handleCheckPDFFile = () => {
        props.dispatch({ type: "get_pdf_file", payload: { drawing_id: props.row.drawing_id, order_id: props.row.order_id } })
    }

    return (
        <div
            onMouseDown={() => { setmouseDown(true) }}
            onMouseMove={() => {
                if (mouseDown) {
                    setmouseMove(true)
                    setmouseDown(false)
                }
            }}
            onMouseUp={() => {
                if (!mouseMove) handleCheckPDFFile()
                setmouseMove(false)
            }}
            style={{ textOverflow: "ellipsis", whiteSpace: "none", overflow: "hidden" }}>
            <Tooltip title={props.text} placement="top-start" >
                {props.text}
            </Tooltip>
        </div>
    )
}

export function CustomFixturPicCell(props: CustomCellProps) {

    const handleCheckPDFFile = () => {
        props.dispatch({ type: "get_fixture_pic", payload: props.row.id })
    }

    return (
        <div
            onClick={() => { handleCheckPDFFile() }}
            style={{ textOverflow: "ellipsis", whiteSpace: "none", overflow: "hidden", userSelect: "none" }}>
            <Tooltip title={props.text} placement="top-start" >
                {props.text}
            </Tooltip>
        </div>
    )
}

const FromListContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    margin: "1rem 0rem"
}))

function Unschedule() {
    const dispatch = useAppDispatch()

    const [orderId, setOrderId] = useState('')
    const [processId, setProcessId] = useState('')
    const [orderFile, setOrderFile] = useState(new File([], ''))
    const [tableSelectList, setTableSelectList] = useState<any[]>([])
    const [openCheckDialog, setOpenCheckDialog] = useState<boolean>(false)
    const [combinationCNC, setCombinationCNC] = useState('')
    const [optionPage, setOptionPage] = useState(1)

    const materialList = useAppSelector(state => state.orderSlice.materialList)
    const orderList = useAppSelector(state => state.orderSlice.orderList)
    const selectCncOptions = useAppSelector(state => state.cncInfoSlice.selectCncOptions)
    const filterState = useAppSelector(state => state.orderSlice.filterState)
    const processList = useAppSelector(state => state.cncProgramSlice.processList)
    const programOrderIds = useAppSelector(state => state.cncProgramSlice.programOrderIds)
    const pageInfo = useAppSelector(state => state.orderSlice.pageInfo)
    const cncPageInfo = useAppSelector(state => state.cncInfoSlice.pageInfo)
    const selectOrderOptions = useAppSelector(state => state.orderSlice.selectOrderOptions)
    const loading = useAppSelector(state => state.mainSlice.loading)

    const total_processing_time = useMemo(() => {
        const list = tableSelectList.map(t => Number(t.total_cycle_time))
        const sum = list.reduce((a, b) => a + b, 0)
        return sum.toFixed(2)
    }, [tableSelectList])

    const queryData: any = useMemo(() => {
        return {
            endTime: dateToStringYMD(pageInfo.queryEndTime),
            limit: pageInfo.pageLimited,
            page: pageInfo.page,
            startTime: dateToStringYMD(pageInfo.queryStartTime),
            orderId: pageInfo.queryOrderId === '全部' ? '' : pageInfo.queryOrderId,
            drawingId: pageInfo.queryDrawId,
            state: filterState === '全部' ? '' : filterState,
            material_type: pageInfo.material_type === '全部' ? null : pageInfo.material_type
        }
    }, [pageInfo.page, pageInfo.queryStartTime, pageInfo.queryEndTime, pageInfo.queryOrderId, pageInfo.queryDrawId, pageInfo.material_type, filterState])

    const pageOrderList = useMemo(() => {
        let list = orderList.map((order: any) => {
            let materialTypeText = '暂无'
            if (order.material_type !== null && order.material_type.length > 0) {
                materialTypeText = ''
                order.material_type.forEach((m: any) => {
                    materialTypeText = materialTypeText === '' ? m : materialTypeText + ' | ' + m
                })
            }

            const data = {
                id: order.id,
                order_id: order.order_id,
                process_info: `${order.process_id}(${order.process_code || '暂无'})`,
                drawing_id: order.drawing_id,
                fixture_info: '查看',
                total_cycle_time: Number(order.total_cycle_time).toFixed(2),
                material_type: materialTypeText,
                tool_list: order.tool_list.length,
                state: order.state as any,
                commit_date: order.commit_date?.split(' ')[0] || '暂无',
                creator: order.creator,
                operations: null
            }
            return data
        })

        return list
    }, [orderList])

    const handleGetData = (showSnackBar?: string) => {
        const data = {
            ...queryData,
            showSnackBar: showSnackBar,
            startTime: queryData.orderId === '' ? queryData.startTime : null,
            endTime: queryData.orderId === '' ? queryData.endTime : null
        }

        dispatch({
            type: "getOrder",
            payload: data
        })
    }

    const productionPageChange = (page: number) => {
        dispatch(setOrderPage(page))
    }

    const fetchNewData = (data: ProductionInterface) => {
        dispatch(addProduction(data))
    }

    const handleDeleteData = (index: number) => {
        const value = pageOrderList[index]
        const process_id = value.process_info.split("(")[0]
        const order = orderList.find(o => o.order_id === pageOrderList[index].order_id && o.process_id === process_id)
        if (!order) return
        dispatch({ type: "delete_order", payload: { data: order.id, query: queryData } })
    }

    const handleWownLoadFile = (index: number) => {
        const value = pageOrderList[index]
        const process_id = value.process_info.split("(")[0]
        const target = orderList.find(o => value.order_id === o.order_id && process_id === o.process_id)
        if (!target) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未找到对应订单！', type: "error" } })
            return
        }
        dispatch({ type: "downloadFile", payload: { id: null, productionOrderId: target.id } })
    }

    const handleClickRecord = () => {
        if (!orderId || !processId) {
            const errMsg = !orderId ? "订单ID不能为空！" : "工序ID不能为空！"
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: errMsg, type: "error" } })
            return
        }

        const data: ProductionOrder = {
            order_id: orderId,
            process_id: processId.split("(")[0],
            process_code: processId.split("(")[1].split(")")[0] === '暂无' ? '' : processId.split("(")[1].split(")")[0],
            create_time: dateToStringYMD(new Date())
        }

        dispatch({ type: "add_order", payload: { data: data, query: queryData } })
    }

    const handleRecordByFile = () => {
        if (!orderFile?.name) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '订单文件不能为空！', type: "error" } })
            return
        }

        const data: ProductionOrder = {
            order_file: orderFile
        }

        api.setConfig(true)
        dispatch({ type: "add_order", payload: { data: data, query: queryData } })
    }

    const handleClickCombinate = () => {
        setOpenCheckDialog(true)
    }

    const handleAddCombination = () => {
        const ids = tableSelectList.map(t => t.id)
        // console.log('tableSelectList', tableSelectList)
        const f_cnc: any = selectCncOptions.find(c => c.name === combinationCNC)

        const data: CombinationList = {
            production_order_id_list: ids,
            cnc_info_id: f_cnc.id
        }
        
        dispatch({ type: "add_order_combinations", payload: { data: data, query: queryData } })
    }

    const handleCheckTool = (index: number) => {
        const value = pageOrderList[index]
        const process_id = value.process_info.split("(")[0]
        const target: any = orderList.find(o => o.order_id === pageOrderList[index].order_id && o.process_id === process_id)
        if (!target) return
        dispatch(setTableDialog({
            open: true,
            title: "刀具列表",
            content: CustomMaterialWithList,
            btns: [],
            data: target.tool_list
        }))
    }

    const handleAdCombinationConfirm = () => {
        if (combinationCNC === "") {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: 'CNC不能为空！', type: "error" } })
            return
        }

        if (tableSelectList.length === 0) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '订单-工序列表不能为空！', type: "error" } })
            return
        }

        handleAddCombination()
        setOpenCheckDialog(false)

    }

    const handleReGetData = (msg: string) => () => {
        if (loading) return
        handleGetData(msg)
        dispatch(setLoading(true))
    }

    useEffect(() => {
        dispatch({ type: "get_cnc_program_orderIds", payload: { startTime: queryData.startTime, endTime: queryData.endTime } })
    }, [queryData.startTime, queryData.endTime])

    useEffect(() => {
        const query = {
            limit: cncPageInfo.pageLimited,
            page: cncPageInfo.page
        }

        dispatch({ type: "get_cnc_info", payload: query })
    }, [cncPageInfo])

    useEffect(() => {
        handleGetData()

        return () => {
            dispatch(setTableOperatrRow(null))
        }
    }, [pageInfo.page])

    useEffect(() => {
        if (!orderId) return
        dispatch({ type: "get_unprocess_ids", payload: orderId })
    }, [orderId])

    useEffect(() => {
        if (processList.length === 0 || orderId === '') {
            setProcessId('')
            return
        }
        setProcessId(processList[0])
    }, [processList, orderId])

    const fn_list: OperateFnInfo[] = [
        // { tooltip: "下载程序文件", fn: handleWownLoadFile, element: <DownloadIcon sx={{ fontSize: "1.1rem" }} color="primary" /> },
        { tooltip: "删除", fn: handleDeleteData, element: <DeleteIcon sx={{ fontSize: "1.1rem" }} color="error" />, dialogTitleText: "删除订单信息" }
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: fn_list
    }

    const productionTableHead = [
        { text: "id", hidden: true },
        { text: "订单ID", showSort: true, deleteConfirm: true },
        { text: "工序", showSort: true, deleteConfirm: true },
        { text: "图纸ID", deleteConfirm: true, customElement: CustomPDFCell },
        { text: "装夹信息", deleteConfirm: true, customElement: CustomFixturPicCell },
        { text: "加工时间(min)", deleteConfirm: true },
        { text: "材料类型", },
        { text: "刀具数", customElement: ToolTableCellWithEye, fn: handleCheckTool },
        { text: "状态", customElement: StateCell, deleteConfirm: true },
        { text: "交货时间", showSort: true, deleteConfirm: true },
        { text: "创建者" },
        { text: "操作" }
    ]

    const checkInfo = {
        type: CustomTableCheckType.group,
        text: '是否组合',
        width: '8%',
        selectKey: 'id',
        ifDisabled: (row: any) => { return row['state'] === '已组合' },
        fn: (k: any) => { setTableSelectList(k) },
        checkBoxSize: 'small'
    }

    const btnInfos: CustomDialogBtnInfo[] = [
        { text: '确认', handle: handleAdCombinationConfirm },
        { text: '取消', handle: () => { setOpenCheckDialog(false) } }
    ]

    useEffect(() => {
        dispatch({ type: "get_cnc_names" })
        dispatch({ type: "get_material_type" })
    }, [])

    return (
        <Box sx={{ height: "98%", p: "0rem 1rem", boxSizing: "border-box" }}>
            <FromListContainer>
                <CustomKeyValue
                    keyText={"订单ID"}
                    value={orderId}
                    handleOnchange={(e) => {
                        setOrderId(e.target.value)
                    }}
                    handleOnblur={(e) => {
                        setOrderId(e.target.value)
                    }}
                    keyWidth={30}
                    width="16rem"
                    type="autocomplete"
                    selectOptions={programOrderIds} />
                <CustomKeyValue
                    keyText={"工序ID"}
                    value={processId}
                    handleOnchange={(e) => { setProcessId(e.target.value) }}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    type="select"
                    width="16rem"
                    selectOptions={processList || []} />
                <CustomButton
                    tooltipText={"点击录入"}
                    buttonText={"录入"}
                    sx={{ ml: "1rem" }}
                    variant={"contained"}
                    size={"small"}
                    handle={handleClickRecord} />
                <CustomKeyValue
                    keyText={"订单文件"}
                    value={orderFile?.name}
                    handleOnchange={(e) => { setOrderFile(e.target.files[0]) }}
                    sx={{ ml: "1rem" }}
                    keyWidth={35}
                    type="file"
                    width="16rem" />
                <CustomButton
                    tooltipText={"通过订单文件录入"}
                    buttonText={"订单文件录入"}
                    sx={{ ml: "1rem" }}
                    variant={"contained"}
                    size={"small"}
                    handle={handleRecordByFile} />
                <CustomButton
                    tooltipText={"点击组合订单"}
                    buttonText={"组合订单"}
                    sx={{ ml: "1rem" }}
                    variant={"contained"}
                    size={"small"}
                    handle={handleClickCombinate} />
                <Box sx={{ ml: "auto", fontWeight: "bold" }}>
                    {`加工总时长： ${total_processing_time}`}
                </Box>
            </FromListContainer>
            <Card sx={{ height: "92.4%", p: "0rem 1rem 1rem", boxSizing: "border-box" }}>
                <Box sx={{ m: "0.5rem 0rem", fontSize: "0.8rem", display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Tooltip title="选择查询开始时间" placement="top-start">
                            <CalendarMonthIcon color="primary" />
                        </Tooltip>
                        <DatePicker
                            selected={pageInfo.queryStartTime}
                            onChange={(d) => { dispatch(setOrderQueryStartTime(d)) }}
                            showTimeSelect={false}
                            timeIntervals={1}
                            dateFormat={"yyyy-MM-dd"}
                            className="query_date" />
                    </Box>
                    <Box sx={{ mr: "0.5rem" }}>至</Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Tooltip title="选择查询结束时间" placement="top-start">
                            <CalendarMonthIcon color="primary" />
                        </Tooltip>
                        <DatePicker
                            selected={pageInfo.queryEndTime}
                            onChange={(d) => { dispatch(setOrderQueryEndTime(d)) }}
                            showTimeSelect={false}
                            timeIntervals={1}
                            dateFormat={"yyyy-MM-dd"} />
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", ml: "1rem" }}>
                        <Box>订单ID:</Box>
                        <Autocomplete
                            className="custom-autocomplete"
                            freeSolo
                            sx={{
                                display: 'inline-block',
                                '& input': {
                                    width: "15rem",
                                    bgcolor: 'background.paper',
                                    height: '1rem',
                                    fontSize: "0.8rem",
                                    border: "1px solid rgb(96, 96, 96)",
                                    color: (theme) =>
                                        theme.palette.getContrastText(theme.palette.background.paper),
                                },
                                ml: "0.3rem",
                            }}
                            options={['全部', ...programOrderIds].map(tl => tl)}
                            renderInput={(params) => (
                                <div ref={params.InputProps.ref}>
                                    <input type="text" {...params.inputProps} style={{ padding: "0.2rem", borderRadius: "0.2rem" }} />
                                </div>
                            )}
                            value={pageInfo.queryOrderId}
                            onChange={(e, value) => { dispatch(setOrderQueryOrderId(value)) }}
                            onBlur={(e: any) => { dispatch(setOrderQueryOrderId(e.target.value)) }}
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
                    <input
                        placeholder="查询图纸ID"
                        style={{ padding: "0.2rem 0.5rem", marginLeft: "1rem", width: "15rem" }}
                        onChange={(e) => { dispatch(setOrderQueryDrawId(e.target.value)) }} />
                    <Box sx={{ display: "flex", alignItems: "center", ml: "1rem" }}>
                        <Box>材料类型:</Box>
                        <Autocomplete
                            className="custom-autocomplete"
                            freeSolo
                            sx={{
                                display: 'inline-block',
                                '& input': {
                                    width: "10rem",
                                    bgcolor: 'background.paper',
                                    height: '1rem',
                                    fontSize: "0.8rem",
                                    border: "1px solid rgb(96, 96, 96)",
                                    color: (theme) =>
                                        theme.palette.getContrastText(theme.palette.background.paper),
                                },
                                ml: "0.3rem",
                            }}
                            options={['全部', ...materialList].map(tl => tl)}
                            renderInput={(params) => (
                                <div ref={params.InputProps.ref}>
                                    <input type="text" {...params.inputProps} style={{ padding: "0.2rem", borderRadius: "0.2rem" }} />
                                </div>
                            )}
                            value={pageInfo.material_type}
                            onChange={(e, value) => { dispatch(setFilterMaterialType(value)) }}
                            onBlur={(e: any) => { dispatch(setFilterMaterialType(e.target.value)) }}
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
                    <Box sx={{ display: "flex", alignItems: "center", ml: "1rem" }}>
                        <Box>订单状态：</Box>
                        <select
                            value={filterState}
                            onChange={(e) => { dispatch(filterOrderListByState(e.target.value)) }}
                            style={{ width: "10rem", padding: "0.2rem" }} >
                            {
                                ['全部', '已组合', '未组合'].map(s => {
                                    return <option key={s}>{s}</option>
                                })
                            }
                        </select>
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
                <Box sx={{ width: "100%", height: "90%" }}>
                    <CustomTables
                        tableHeadInfo={productionTableHead}
                        tableData={pageOrderList}
                        filterData={['id']}
                        size={"small"}
                        onEnter={fetchNewData}
                        operateInfo={operateInfo}
                        ceilWidth={[0, 14, 10, 15, 6, 12, 7, 7, 8, 10, 6, 4]}
                        checkInfo={checkInfo} />
                </Box>
                <CustomPagination
                    page={pageInfo.page}
                    count={pageInfo.pageCount}
                    onChange={productionPageChange} />
            </Card>

            <CustomDialog
                dialogTitle={"组合订单信息"}
                open={openCheckDialog}
                handleClose={() => { setOpenCheckDialog(false) }}
                btnInfos={btnInfos}>
                <Box sx={{ width: "35rem", fontSize: "0.9rem" }}>
                    <CustomKeyValue
                        keyText={"CNC"}
                        type="autocomplete"
                        selectOptions={selectCncOptions.map(c => c.name)}
                        value={combinationCNC}
                        keyWidth={30}
                        sx={{ width: "100%", mb: "1rem" }}
                        // handleOnchange={(e) => { setCombinationCNC(e.target.value) }}
                        handleOnblur={(e) => { setCombinationCNC(e.target.value) }}
                    />
                    <Box sx={{ mb: "0.5rem" }}>
                        <span>总数： </span>
                        <span>{tableSelectList.length}</span>
                    </Box>
                    <Box sx={{ width: "100%", display: "flex", border: "1px solid #efefef" }}>
                        <Box sx={{ width: "50%", p: "0.2rem 0.5rem" }}>订单ID</Box>
                        <Box sx={{ width: "50%", p: "0.2rem 0.5rem", borderLeft: "1px solid #efefef" }}>工序ID</Box>
                    </Box>
                    {
                        tableSelectList.map((item, index) => {
                            return (
                                <Box key={index} sx={{ width: "100%", display: "flex", border: "1px solid #efefef", borderTop: "0px solid #efefef" }}>
                                    <Box sx={{ width: "50%", p: "0.5rem" }}>{item.order_id}</Box>
                                    <Box sx={{ width: "50%", p: "0.5rem", borderLeft: "1px solid #efefef" }}>{item.process_info}</Box>
                                </Box>
                            )
                        })
                    }
                </Box>
            </CustomDialog>
        </Box>
    )
}

export default Unschedule