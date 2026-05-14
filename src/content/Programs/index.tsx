import { Autocomplete, Box, Button, Card, CircularProgress, MenuItem, Select, Tooltip } from '@mui/material'
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh"
import EditIcon from "@mui/icons-material/Edit"

import { useEffect, useMemo, useState } from 'react'

import CustomKeyValue from '../../component/CustomKeyValue'
import CustomTables, { CustomCellProps, CustomHeadElementProps } from '../../component/CustomTables'
import CustomPagination from '../../component/CustomPagination'
import CustomDialog, { CustomDialogBtnInfo } from '../../component/CustomDialog'
import CustomButton from '../../component/CustomButton'
import { dateToStringYMD, dateToStringYMDHMS } from '../../utils/date'
import { useAppDispatch, useAppSelector } from '../../utils/hooks'
import { setLoading, setTableDialog } from '../../features'
import { CncProgramSerializer } from '../../api/api'
import { ToolTableCellWithEye } from '../CNC/cncInfo'
import { CNCProgramQuery } from '../../saga/cnc_program'
import DownloadIcon from "@mui/icons-material/Download"
import { setFilterOrderId, setFilterProcessId, setFilterState, setProgramPage, setProgramQueryEndTime, setProgramQueryStartTime } from '../../features/cncProgram'
import DatePicker from 'react-datepicker'
import { api } from '../..';
import { CustomPDFCell } from "../Production/unschdule"
import axios from 'axios';
import { baseUrl } from '../../api';

interface FileInfo {
    sub_id: number;
    program_file: File;
    pdf_file: File;
    is_new: boolean;
}

function ToolDetailList() {
    const tableDialog = useAppSelector(state => state.mainSlice.tableDialog)

    return (
        <Box sx={{ width: "40rem", maxHeight: "40rem", overflow: "auto", scrollbarWidth: "none", padding: "0rem 1rem 1rem", fontSize: "0.9rem" }}>
            <Box sx={{ mb: "0.5rem" }}>{`订单ID： ${tableDialog.data.order_id}`}</Box>
            <Box sx={{ mb: "0.5rem" }}>{`工序ID： ${tableDialog.data.process_id}`}</Box>
            <Box sx={{ mb: "0.5rem" }}>{`子程序： ${tableDialog.data.sub_id}`}</Box>
            <Box sx={{ fontSize: "0.9rem", display: "flex", alignItems: 'center', borderTop: '1px solid #efefef', borderBottom: '1px solid #efefef' }}>
                <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>序号</Box>
                <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀具名称</Box>
                <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>刀具直径</Box>
                <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>安装长度</Box>
                <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>避位长度</Box>
                <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>最大深度</Box>
            </Box>
            {
                tableDialog.data.tool_list.map((t: any, i: number) => {
                    console.log("tool_list", t)
                    return (
                        <Box key={i} sx={{ fontSize: "0.9rem", display: "flex", alignItems: 'center', width: "100%", borderBottom: '1px solid #efefef' }}>
                            <Box sx={{ width: "10%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{i + 1}</Box>
                            <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.name || '暂无'}</Box>
                            <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.diameter || '暂无'}</Box>
                            <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef' }}>{t.length || '暂无'}</Box>
                            <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>{t.avoid_length || '暂无'}</Box>
                            <Box sx={{ width: "18%", textAlign: "center", height: "2rem", lineHeight: "2rem", borderLeft: '1px solid #efefef', borderRight: '1px solid #efefef' }}>{t.max_z || '暂无'}</Box>
                        </Box>
                    )
                })
            }
        </Box>
    )
}

function ToolInfoEditable(props: CustomCellProps) {
    const [openEditToolInfoFileDialog, setOpenEditToolInfoFileDialog] = useState(false)
    const [file, setFile] = useState(new File([], ''))

    const cncProgram = useAppSelector(state => state.cncProgramSlice.cncProgram)
    const pageInfo = useAppSelector(state => state.cncProgramSlice.pageInfo)

    const queryData: CNCProgramQuery = useMemo(() => {
        return {
            endTime: dateToStringYMD(pageInfo.queryEndTime),
            limit: pageInfo.pageLimited,
            page: pageInfo.page,
            startTime: dateToStringYMD(pageInfo.queryStartTime)
        }
    }, [pageInfo.queryStartTime, pageInfo.queryEndTime, pageInfo.page])

    const btnInfo: CustomDialogBtnInfo[] = [
        {
            text: '确认', handle: () => {
                const targte = cncProgram.find(c => c.process_id === props.row.process_id && c.order_id === props.row.order_id && c.sub_id === props.row.sub_id)
                if (!targte) return

                setOpenEditToolInfoFileDialog(false)
                api.setConfig(true)
                props.dispatch({ type: "updateFile", payload: { id: targte.id, tool_inf_file: file, query: queryData } })
            }
        },
        { text: '取消', handle: () => { setOpenEditToolInfoFileDialog(false) } }
    ]

    useEffect(() => {
        const file = new File([], props.text)
        setFile(file)
    }, [props.text])

    return (
        <>
            <Box sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} onClick={() => { setOpenEditToolInfoFileDialog(true) }}>
                <Tooltip title={`点击可修改:${props.text}}`} placement='top-start'>
                    {props.text || '暂无'}
                </Tooltip>
            </Box>
            <CustomDialog
                dialogTitle={'修改刀具信息文件'}
                open={openEditToolInfoFileDialog}
                handleClose={() => {
                    setOpenEditToolInfoFileDialog(false)
                }}
                btnInfos={btnInfo}>
                <Box sx={{ width: "35rem" }}>
                    <Box sx={{ fontSize: "0.9rem" }}>
                        <Box sx={{ display: "flex", alignItems: 'center', border: "1px solid #efefef" }}>
                            <Box sx={{ width: "33%", p: "0.3rem 0.5rem" }}>订单ID</Box>
                            <Box sx={{ width: "33%", p: "0.3rem 0.5rem", borderLeft: "1px solid #efefef" }}>工序ID</Box>
                            <Box sx={{ width: "33%", p: "0.3rem 0.5rem", borderLeft: "1px solid #efefef" }}>子程序ID</Box>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: 'center', border: "1px solid #efefef", borderTop: 0 }}>
                            <Box sx={{ width: "33%", p: "0.3rem 0.5rem" }}>{props.row.order_id}</Box>
                            <Box sx={{ width: "33%", p: "0.3rem 0.5rem", borderLeft: "1px solid #efefef" }}>{props.row.process_id}</Box>
                            <Box sx={{ width: "33%", p: "0.3rem 0.5rem", borderLeft: "1px solid #efefef" }}>{props.row.sub_id}</Box>
                        </Box>
                    </Box>
                    <CustomKeyValue
                        type='file'
                        keyText={'刀具文件'}
                        value={file.name}
                        keyWidth={20}
                        width='35rem'
                        sx={{ mt: "1rem" }}
                        handleOnchange={(e) => {
                            setFile(e.target.files[0])
                        }} />
                </Box>
            </CustomDialog>
        </>
    )
}

export default function Programs() {
    const dispatch = useAppDispatch()
    const [processId, setProcessId] = useState<string>('')
    const [toolFile, setToolFile] = useState<File>(new File([], ''))
    const [orderId, setOrderId] = useState<string>('')
    const [files, setFiles] = useState<FileInfo[]>([{ sub_id: 1, program_file: new File([], ''), pdf_file: new File([], ''), is_new: true }])
    const [currentFileIndex, setCurrentFileIndex] = useState<number>()
    const [addDialog, setAddDialog] = useState(false)
    const [errInfo, setErrInfo] = useState('')
    const [updateToolInfo, setUpdateToolInfo] = useState<File>(new File([], ''))

    const processList = useAppSelector(state => state.cncProgramSlice.processList)
    const pageInfo = useAppSelector(state => state.cncProgramSlice.pageInfo)
    const userInfo = useAppSelector(state => state.mainSlice.userInfo)
    const cncProgram = useAppSelector(state => state.cncProgramSlice.cncProgram)
    const filterOrder = useAppSelector(state => state.cncProgramSlice.filterOrder)
    const filterProcess = useAppSelector(state => state.cncProgramSlice.filterProcess)
    const filterState = useAppSelector(state => state.cncProgramSlice.filterState)
    const subIdList = useAppSelector(state => state.cncProgramSlice.subIdList)
    const programOrderIds = useAppSelector(state => state.cncProgramSlice.programOrderIds)
    const loading = useAppSelector(state => state.mainSlice.loading)

    const user: any = userInfo

    const queryData: CNCProgramQuery = useMemo(() => {
        return {
            endTime: dateToStringYMD(pageInfo.queryEndTime),
            limit: pageInfo.pageLimited,
            page: pageInfo.page,
            order_id: filterOrder === '全部' ? '' : filterOrder,
            process_id: filterProcess === '全部' ? '' : filterProcess,
            orderState: filterState === '全部' ? '' : filterState,
            startTime: dateToStringYMD(pageInfo.queryStartTime)
        }
    }, [pageInfo.queryStartTime, pageInfo.queryEndTime, pageInfo.page, filterOrder, filterProcess, filterState])

    const pageCncProgram = useMemo(() => {
        let cncProgram_: any[] = []
        cncProgram.forEach((c) => {
            const data = {
                order_id: c.order_id,
                process_id: c.process_id,
                sub_id: c.sub_id,
                drawing_id: c.drawing_id,
                // tool_inf_file_path: c.tool_inf_file_path,
                tool_list: c.tool_list.length,
                cycle_time: c.cycle_time.toFixed(1),
                create_time: c.create_time,
                creator: c.creator,
                operations: null
            }
            cncProgram_.push(data)
        })

        cncProgram_.sort((a, b) => a.sub_id - b.sub_id)

        return cncProgram_
    }, [cncProgram])

    const orderList = useMemo(() => {
        if (filterOrder === '全部') return ['全部']
        return ['全部', ...processList]
    }, [processList, filterOrder])

    const handleGetData = (showSnackBar?: string) => {
        dispatch(setLoading(true))
        dispatch({
            type: "get_cnc_programs",
            payload: {
                ...queryData,
                startTime: queryData.order_id === '' ? queryData.startTime : null,
                endTime: queryData.order_id === '' ? queryData.endTime : null,
                showSnackBar: showSnackBar
            }
        })
    }

    const dialogClose = () => {
        setAddDialog(false)
        setToolFile(new File([], ''))
        setOrderId('')
        setProcessId('')
        setFiles([{ sub_id: 1, program_file: new File([], ''), pdf_file: new File([], ''), is_new: true }])
        setErrInfo('')
    }

    const handleSelectFile = (event: any, index: number, type: string) => {
        if (orderId === '') {
            setErrInfo('订单ID不能为空')
            return
        }

        if (processId === '') {
            setErrInfo('工序ID不能为空')
            return
        }

        // if (toolFile.name === '') {
        //     setErrInfo('刀具信息文件不能为空')
        //     return
        // }

        setCurrentFileIndex(index)

        if (toolFile.size === 0) setToolFile(new File([], ''))

        setFiles((p) => {
            const p_ = [...p]
            if (type === "program") {
                p[index].program_file = event.target.files[0]
                p[index].pdf_file = p[index].pdf_file.size === 0 ? new File([], '') : p[index].pdf_file
            }
            if (type === "pdf") {
                p[index].pdf_file = event.target.files[0]
                p[index].program_file = p[index].program_file.size === 0 ? new File([], '') : p[index].program_file
            }

            // console.log("files",files)
            return p_
        })

        const existed: any = subIdList.find(id => id[0] === index + 1)
        if (existed !== undefined) {
            setFiles((p) => {
                const p_ = [...p]
                p_[index].is_new = false
                return p_
            })
        }
    }

    const handleUploadFiles = async () => {
        try {
            files.forEach(f => {
                if (f.program_file.size === 0) return
                if (f.is_new) {
                    const data: CncProgramSerializer = {
                        order_id: orderId,
                        process_id: processId,
                        program_file: f.program_file,
                        creator: user.id,
                        create_time: dateToStringYMDHMS(new Date()),
                        sub_id: f.sub_id,
                        tool_list_file: f.pdf_file,
                        // tool_inf_file: toolFile.size === 0 ? null : toolFile
                    }

                    api.setConfig(true)
                    dispatch({ type: "add_cnc_program", payload: { data: data, query: queryData } })
                } else {
                    const existed: any = cncProgram.find(c => c.order_id === orderId && c.process_id === processId && c.sub_id === f.sub_id)
                    if (!existed) return
                    const update_data: CncProgramSerializer = {
                        id: existed.id,
                        order_id: orderId,
                        process_id: processId,
                        program_file: f.program_file,
                        creator: user.id,
                        create_time: dateToStringYMDHMS(new Date()),
                        sub_id: f.sub_id,
                        tool_list_file: f.pdf_file,
                        // tool_inf_file: toolFile.size === 0 ? null : toolFile
                    }

                    api.setConfig(true)
                    dispatch({ type: "recover_cnc_program_file", payload: { data: update_data, query: queryData } })
                }
            })

        } catch (error: any) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: error.message, type: "error" } })
        }

        dialogClose()
    }

    const handleDeleteFile = (i: any) => {
        const target = cncProgram.find(p => p.order_id === pageCncProgram[i].order_id &&
            p.process_id === pageCncProgram[i].process_id &&
            p.sub_id === pageCncProgram[i].sub_id)

        if (target) dispatch({ type: "deleteFile", payload: { id: target.id, dispatch: dispatch, query: queryData } })
    }

    const handleClickDownloadFile = (i: any) => {
        const targetProgram = cncProgram.find(c => c.order_id === pageCncProgram[i].order_id &&
            c.process_id === pageCncProgram[i].process_id &&
            c.sub_id === pageCncProgram[i].sub_id)

        if (targetProgram) {
            dispatch({ type: "downloadFile", payload: { id: targetProgram.id, productionOrderId: null } })
        } else {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未找到对应ID', type: "error" } })
        }
    }

    useEffect(() => {
        if (orderId) dispatch({ type: "getPrcoesses", payload: orderId })
        if (filterOrder && !orderId) dispatch({ type: "getPrcoesses", payload: filterOrder })
    }, [orderId, filterOrder])

    useEffect(() => {
        dispatch({ type: "get_cnc_program_orderIds", payload: { startTime: queryData.startTime, endTime: queryData.endTime } })
    }, [queryData.startTime, queryData.endTime])

    useEffect(() => {
        if (filterOrder !== '全部') return

        dispatch({ type: "getPrcoesses", payload: filterOrder })
        handleGetData()
    }, [pageInfo.page, filterOrder])

    useEffect(() => {
        if (processList.length === 0 || orderId === '') return
        setProcessId(processList[0])
    }, [processList, orderId])

    useEffect(() => {
        dispatch(setFilterProcessId(orderList[0]))
    }, [orderList])

    useEffect(() => {
        if (orderId === '' || processId === '') return
        dispatch({ type: "check_sub_ids", payload: { order_id: orderId, process_id: processId } })
    }, [orderId, processId])

    useEffect(() => {
        if (!subIdList || subIdList.length === 0 || !orderId || !processId) return
        // console.log("subIdList", subIdList)
        const list: any = []
        subIdList.forEach((s, i) => {
            const pdf_path: string = subIdList[i][3]
            const pdf_name: string = pdf_path.split('/')[pdf_path.split('/').length - 1]

            list.push({
                sub_id: s[0],
                program_file: new File([], s[1]),
                pdf_file: new File([], pdf_name),
                is_new: false
            })

            if (s[0] === i + 1) {

            } else {
                for (let i_ = 1; i_ < s[0] - i; i_++) {
                    list.push({
                        sub_id: i + i_,
                        program_file: new File([], ''),
                        pdf_file: new File([], ''),
                        is_new: true
                    })
                }
            }
        })

        list.sort((a: any, b: any) => a.sub_id - b.sub_id)

        setFiles(list)

        if (!subIdList[0]) return

        // const toolInfopath: string = subIdList[0][2]
        // const toolInfoFileName: string = toolInfopath.split('/')[toolInfopath.split('/').length - 1]
        // setToolFile(new File([], toolInfoFileName))
        setToolFile(new File([], ""))

    }, [subIdList, orderId, processId])

    const fileTableHead = [
        { text: "订单ID", deleteConfirm: true },
        { text: "工序ID", deleteConfirm: true },
        { text: "子程序", deleteConfirm: true },
        { text: "图纸ID", customElement: CustomPDFCell },
        // { text: "刀具信息文件", customElement: ToolInfoEditable },
        {
            text: "刀具数", customElement: ToolTableCellWithEye, fn: (index: any) => {
                const target = cncProgram.find(c => c.order_id === pageCncProgram[index].order_id && c.process_id === pageCncProgram[index].process_id && c.sub_id === pageCncProgram[index].sub_id)
                dispatch(setTableDialog({
                    open: true,
                    title: "刀具列表",
                    content: ToolDetailList,
                    btns: [],
                    data: target,
                    size: 'md',
                    conntentWidth: '40rem'
                }))
            }
        },
        { text: "模拟加工时间(分钟)" },
        { text: "上传时间" },
        { text: "上传者" },
        { text: "操作" }
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "删除该文件",
                fn: handleDeleteFile,
                element: <DeleteIcon color='error' sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: '删除程序文件'
            },
            {
                tooltip: "下载文件",
                fn: handleClickDownloadFile,
                element: <DownloadIcon color='primary' sx={{ fontSize: "1.2rem" }} />
            }
        ]
    }

    const addDialogBtns: CustomDialogBtnInfo[] = [
        {
            text: '确认', handle: handleUploadFiles
        },
        {
            text: '关闭', handle: dialogClose
        },
    ]

    const stateList = ['全部', '未加工', '已加工']

    return (
        <Box sx={{ p: "1rem", height: "95%" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomButton
                    tooltipText={'点击上传'}
                    buttonText={'上传程序'}
                    handle={() => { setAddDialog(true) }}
                    variant={"contained"} />
            </Box>
            <CustomDialog
                dialogTitle={'上传程序文件'}
                open={addDialog}
                handleClose={dialogClose}
                btnInfos={addDialogBtns}
                maxWidth={"lg"}>
                <Box sx={{ width: "40rem", p: '0rem 1rem 1rem' }}>
                    <Box sx={{ fontSize: "0.85rem", mb: "1rem" }}>订单工序信息</Box>
                    <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                        <CustomKeyValue
                            keyText={'订单ID'}
                            value={orderId}
                            keyWidth={30}
                            width='19.5rem'
                            handleOnchange={(e) => {
                                setOrderId(e.target.value)
                                setErrInfo('')
                                setFiles([{
                                    sub_id: 1,
                                    program_file: new File([], ''),
                                    pdf_file: new File([], ''),
                                    is_new: true
                                }])
                            }} />
                        <CustomKeyValue
                            keyText={'工序ID'}
                            value={processId}
                            selectOptions={processList}
                            width='19.5rem'
                            keyWidth={30}
                            sx={{ ml: "1rem" }}
                            type='select'
                            handleOnchange={(e: any) => {
                                setProcessId(e.target.value)
                                setErrInfo('')
                                setFiles([{
                                    sub_id: 1,
                                    program_file: new File([], ''),
                                    pdf_file: new File([], ''),
                                    is_new: true
                                }])
                            }} />
                        {/* <CustomKeyValue
                            keyText={'刀具信息'}
                            value={toolFile.name}
                            width='19.5rem'
                            keyWidth={30}
                            sx={{ mt: "1rem" }}
                            type='file'
                            handleOnchange={(e: any) => {
                                setErrInfo('')
                                setToolFile(e.target.files[0])
                            }} /> */}
                    </Box>
                    <Box sx={{ color: "red", fontSize: "0.85rem", mb: "1.5rem" }}>{errInfo}</Box>
                    <Box sx={{ fontSize: "0.85rem", mb: "1rem" }}>子程序文件列表</Box>
                    {
                        files.map((f, i) => {

                            return (
                                <Box key={i} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: "1rem" }}>
                                    <CustomKeyValue
                                        keyText={`文件${i + 1}`}
                                        value={f.program_file.name}
                                        keyWidth={30}
                                        width='35rem'
                                        type='file'
                                        // disabled={orderId === '' || processId === '' || toolFile.name === ''}
                                        handleOnchange={(e) => {
                                            handleSelectFile(e, i, 'program')
                                        }} />
                                    <CustomKeyValue
                                        keyText={`PDF${i + 1}`}
                                        value={f.pdf_file.name}
                                        keyWidth={30}
                                        width='35rem'
                                        type='file'
                                        sx={{ ml: "1rem" }}
                                        // disabled={orderId === '' || processId === '' || toolFile.name === ''}
                                        handleOnchange={(e) => {
                                            handleSelectFile(e, i, 'pdf')
                                        }} />
                                </Box>
                            )
                        })
                    }
                    <Box sx={{ mt: "1rem", textAlign: "center" }}>
                        <AddIcon onClick={() => {
                            setFiles(p => {
                                if (p.length >= 6) return p
                                const p_ = [...p]
                                p_.push({ sub_id: p_[p_.length - 1].sub_id + 1, program_file: new File([], ''), pdf_file: new File([], ''), is_new: true })
                                return p_
                            })
                        }} />
                    </Box>
                </Box>
            </CustomDialog>
            {/* <Card sx={{ padding: "0rem 1rem 1rem", height: "93.5%", mt: "1rem" }}>
                <Box sx={{ height: "95%" }}>
                    <Box sx={{ m: "0.5rem 0rem", fontSize: "0.8rem", display: "flex", alignItems: "center", flexWrap: "wrap" }}> */}

            <Card sx={{ padding: "0rem 1rem 1rem", height: "93.5%", mt: "1rem", display: "flex", flexDirection: "column", minHeight: 0 }}>
                <Box sx={{ flex: "1", display: "flex", flexDirection: "column", minHeight: 0 }}>
                    <Box sx={{ m: "0.5rem 0rem", fontSize: "0.8rem", display: "flex", alignItems: "center", flexWrap: "wrap", flexShrink: 0 }}>

                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Tooltip title="选择查询开始时间" placement="top-start">
                                <CalendarMonthIcon color="primary" />
                            </Tooltip>
                            <DatePicker
                                selected={pageInfo.queryStartTime}
                                onChange={(d) => { dispatch(setProgramQueryStartTime(d)) }}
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
                                onChange={(d) => { dispatch(setProgramQueryEndTime(d)) }}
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
                                        width: "20rem",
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
                                value={filterOrder}
                                onChange={(e, value) => { dispatch(setFilterOrderId(value)) }}
                                onBlur={(e: any) => { dispatch(setFilterOrderId(e.target.value)) }}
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
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Box sx={{ marginLeft: "1rem" }}>工序ID：</Box>
                            <select
                                style={{ padding: "0.2rem", marginLeft: "0.3rem", width: "15rem" }}
                                onChange={(e) => { dispatch(setFilterProcessId(e.target.value)) }} >
                                {
                                    orderList.map((o, i) => {
                                        return <option key={i}>{o}</option>
                                    })
                                }
                            </select>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Box sx={{ marginLeft: "1rem" }}>状态：</Box>
                            <select
                                style={{ padding: "0.2rem", marginLeft: "0.3rem", width: "10rem" }}
                                onChange={(e) => { dispatch(setFilterState(e.target.value)) }} >
                                {
                                    stateList.map((s, i) => {
                                        return <option key={i}>{s}</option>
                                    })
                                }
                            </select>
                        </Box>
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<SearchIcon color="primary" />}
                            sx={{ height: "1.6rem", ml: "1rem" }}
                            onClick={() => {
                                handleGetData('查询成功！')
                                dispatch(setLoading(true))
                            }} >
                            {loading ? <CircularProgress size={15} sx={{ ml: "0.75rem" }} /> : "查询"}
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<RefreshIcon color="primary" />}
                            sx={{ height: "1.6rem", ml: "1rem" }}
                            onClick={() => {
                                handleGetData('刷新成功！')
                                dispatch(setLoading(true))
                            }} >
                            {loading ? <CircularProgress size={15} sx={{ ml: "0.75rem" }} /> : "刷新"}
                        </Button>
                    </Box>
                    {/* <CustomTables
                        size={"small"}
                        tableHeadInfo={fileTableHead}
                        tableData={pageCncProgram}
                        operateInfo={operateInfo}
                        ceilWidth={[15, 8, 8, 15, 12, 5, 13, 10, 5, 5]} />
                </Box>
                <CustomPagination
                    page={pageInfo.page}
                    count={pageInfo.pageCount}
                    onChange={(page: number) => { dispatch(setProgramPage(page)) }} /> */}

                    <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
                        <CustomTables
                            size={"small"}
                            tableHeadInfo={fileTableHead}
                            tableData={pageCncProgram}
                            operateInfo={operateInfo}
                            ceilWidth={[15, 8, 8, 15, 5, 13, 10, 5, 5]} />
                    </Box>
                </Box>
                <Box sx={{ flexShrink: 0, pt: "0.5rem", pb: "0.25rem" }}>
                    <CustomPagination
                        page={pageInfo.page}
                        count={pageInfo.pageCount}
                        onChange={(page: number) => { dispatch(setProgramPage(page)) }} />
                </Box>
            </Card>
        </Box>
    )
}