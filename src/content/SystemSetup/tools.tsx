import { Autocomplete, Box, Button, Card, MenuItem, Select } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';

import { useEffect, useMemo, useState } from "react";

import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import CustomPagination from "../../component/CustomPagination";
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { CncTools, TypeEnum } from "../../api/api";
import { setTableOperatrRow } from "../../features";
import { changeTools, setFilterToolType, setToolPage } from "../../features/systemSetup";

export default function ToolLib() {
    const dispatch = useAppDispatch()

    const [toolName, setToolName] = useState('')
    const [toolType, setToolType] = useState<TypeEnum>('CHAMFER')
    const [toolDiameter, setToolDiameter] = useState('')
    const [toolLength, setToolLength] = useState('')
    const [avoidLength, setAvoidLength] = useState('')
    const [filterToolName, setFilterToolName] = useState('')

    const tableOperatrRow = useAppSelector(state => state.mainSlice.tableOperatrRow)
    const tools = useAppSelector(state => state.systemSetupSlice.tools)
    const filterToolType = useAppSelector(state => state.systemSetupSlice.filterToolType)
    const pageInfo = useAppSelector(state => state.systemSetupSlice.toolPageInfo)
    const changedTool = useAppSelector(state => state.systemSetupSlice.changedTool)

    const pageTools = useMemo(() => {
        let list = tools.map((t, i) => {
            const { id, ...rest } = t
            return { index: i + 1 + (pageInfo.page - 1) * pageInfo.pageLimited, ...rest, length: t.length === '' ? '暂无' : t.length }
        })

        list.sort((a, b) => a.name.localeCompare(b.name))
        return list
    }, [tools, pageInfo.page])

    const onClickAddToolInfo = () => {
        if (!toolName || !toolDiameter || !avoidLength || !toolLength || !toolType) {
            const errMsg = !toolName ? '刀具名称不能为空！' : !toolDiameter ? "刀具库直径不能为空！" : !avoidLength ? "避位长度不能为空！" : !avoidLength ? "刀具长度不能为空！" : !toolType ? "刀具类型不能为空！" : "刀具位置不能为空！"
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: errMsg, type: "error" } })
            return
        }

        const data: CncTools = {
            name: toolName,
            diameter: Number(toolDiameter),
            length: Number(toolLength),
            avoid_length: Number(avoidLength),
            type: toolType
        }

        dispatch({ type: "add_tool_info", payload: { data: data, query_toolLib: null, limit: pageInfo.pageLimited, page: pageInfo.page } })
    }

    const handleDeleteTool = (index: number) => {
        const targetTool = tools.find(t => t.name === pageTools[index].name)
        if (!targetTool) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未找到对应的刀具ID！', type: "error" } })
            return
        }

        dispatch({ type: "delete_tool_info", payload: { id: targetTool.id, libId: null, limit: pageInfo.pageLimited, page: pageInfo.page } })
    }

    const handleUpdateTool = (index: number) => {
        dispatch({ type: "update_tools_info", payload: { data: changedTool, query_toolLib: null, limit: pageInfo.pageLimited, page: pageInfo.page } })
    }

    useEffect(() => {
        return () => {
            dispatch(setTableOperatrRow(null))
        }
    }, [])

    useEffect(() => {
        dispatch({ type: "get_tools_info", payload: { lib_id: null, limit: pageInfo.pageLimited, page: pageInfo.page } })
    }, [pageInfo.page])

    const toolLibHead: TableHeadItem[] = [
        { text: "序号", deleteConfirm: true },
        { text: "刀具名称", deleteConfirm: true, showOnEditTitle: true },
        { text: "刀具类型", deleteConfirm: true },
        {
            text: "刀具直径(mm)", editable: true, fn: (item: any) => {
                dispatch(changeTools({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        {
            text: "刀具长度(mm)", editable: true, fn: (item: any) => {
                dispatch(changeTools({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        {
            text: "避位长度(mm)", editable: true, fn: (item: any) => {
                dispatch(changeTools({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        { text: "操作" }
    ]

    const tableOperateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "编辑数据",
                fn: (index: number) => {
                    if (tableOperatrRow === null) {
                        dispatch(setTableOperatrRow(index))
                    } else {
                        dispatch(setTableOperatrRow(null))
                        handleUpdateTool(index)
                    }
                },
                element: <EditIcon color="primary" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "编辑刀具信息"
            },
            {
                tooltip: "删除数据",
                fn: (index: number) => { handleDeleteTool(index) },
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "编辑刀具信息"
            }
        ]
    }

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue
                    keyText={"刀具名称"}
                    value={toolName}
                    width="15rem"
                    keyWidth={30}
                    handleOnchange={(e) => { setToolName(e.target.value) }} />
                <CustomKeyValue
                    keyText={"刀具类型"}
                    value={toolType}
                    width="15rem"
                    keyWidth={30}
                    type="select"
                    sx={{ ml: "1rem" }}
                    selectOptions={Object.values(TypeEnum)}
                    handleOnchange={(e) => { setToolType(e.target.value) }} />
                <CustomKeyValue
                    keyText={"刀具直径"}
                    value={toolDiameter}
                    width="13.5rem"
                    keyWidth={35}
                    sx={{ ml: "1rem" }}
                    handleOnchange={(e) => { setToolDiameter(e.target.value) }} />
                <CustomKeyValue
                    keyText={"刀具长度"}
                    value={toolLength}
                    sx={{ ml: "1rem" }}
                    keyWidth={30} width="15rem"
                    handleOnchange={(e) => { setToolLength(e.target.value) }} />
                <CustomKeyValue
                    keyText={"避位长度"}
                    value={avoidLength}
                    sx={{ ml: "1rem" }}
                    keyWidth={30} width="15rem"
                    handleOnchange={(e) => { setAvoidLength(e.target.value) }} />
                <CustomButton
                    tooltipText={"点击添加刀具信息"}
                    buttonText={"添加"}
                    handle={() => { onClickAddToolInfo() }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "0rem 1rem 1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "95.1%" }}>
                        <Box sx={{ m: "0.5rem 0rem", fontSize: "0.8rem", display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                            <input
                                placeholder="刀具名称"
                                style={{ padding: "0.3rem", borderRadius: "0.2rem", width: "20rem", border: "1px solid rgb(96, 96, 96)" }}
                                value={filterToolName}
                                onChange={(e) => { setFilterToolName(e.target.value) }} />
                            <Box sx={{ display: "flex", alignItems: "center", ml: "1rem" }}>
                                <Box>刀具类型:</Box>
                                <Autocomplete
                                    className="custom-autocomplete"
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
                                    options={['全部', ...Object.values(TypeEnum)].map(tl => tl)}
                                    renderInput={(params) => (
                                        <div ref={params.InputProps.ref}>
                                            <input type="text" {...params.inputProps} style={{ padding: "0.2rem", borderRadius: "0.2rem" }} />
                                        </div>
                                    )}
                                    value={filterToolType}
                                    onChange={(e, value) => { dispatch(setFilterToolType(value)) }}
                                    onBlur={(e: any) => { dispatch(setFilterToolType(e.target.value)) }}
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
                                onClick={() => {
                                    dispatch({
                                        type: "get_tools_info",
                                        payload: {
                                            lib_is: null,
                                            limit: pageInfo.pageLimited,
                                            page: filterToolName === '' ? pageInfo.page : 1,
                                            type: filterToolName === '' ? filterToolType === '全部' ? null : filterToolType : "全部",
                                            name: filterToolName
                                        }
                                    })
                                }} >
                                查询
                            </Button>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<RefreshIcon color="primary" />}
                                sx={{ height: "1.6rem", ml: "1rem" }}
                                onClick={() => {
                                    dispatch({
                                        type: "get_tools_info",
                                        payload: {
                                            lib_is: null,
                                            limit: pageInfo.pageLimited,
                                            page: filterToolName === '' ? pageInfo.page : 1,
                                            type: filterToolName === '' ? filterToolType === '全部' ? null : filterToolType : "全部",
                                            name: filterToolName
                                        }
                                    })
                                }} >
                                刷新
                            </Button>
                        </Box>
                        <CustomTables
                            tableHeadInfo={toolLibHead}
                            tableData={pageTools}
                            size={"small"}
                            operateInfo={tableOperateInfo}
                            ceilWidth={[5, 25, 25, 10, 10, 10, 15]}
                        />
                    </Box>
                    <CustomPagination
                        page={pageInfo.page}
                        count={pageInfo.pageCount}
                        onChange={(page: number) => { dispatch(setToolPage(page)) }} />
                </Box>
            </Card>
        </Box>
    )
}