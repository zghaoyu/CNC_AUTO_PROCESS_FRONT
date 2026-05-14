import { Box, Card, useMediaQuery } from "@mui/material";
import CustomTables, { CustomCellProps, TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { useEffect, useMemo, useState } from "react";
import { FixtureSetup, setFixtureSetup } from "../../features/systemSetup";
import { dateToStringYMDHMS } from "../../utils/date";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";
import { changeTerminalDate, changeZoneDate, CncTerminalnterface, setCncTerminal } from "../../features/cncInfo";
import EditIcon from "@mui/icons-material/Edit"
import { setTableOperatrRow } from "../../features";
import { TerminalApi, TerminalSerializer } from "../../api/api";
import { setCncPage } from "../../features/cncInfo";

export function CustomDescInput(props: CustomCellProps) {
    const [inputValue, setInputValue] = useState(props.text)
    const editMode = useMemo(() => {
        return props.operateRow === props.index
    }, [props.operateRow, props.index])

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value)
    }

    const handleOnBlur = () => {
        props.dispatch(setTableOperatrRow(null))

        const update_data: TerminalSerializer = { ...props.row, description: inputValue }
        props.dispatch({ type: "update_terminal_info", payload: update_data })
    }

    return (
        editMode ?
            <input
                autoFocus
                value={inputValue}
                style={{ padding: "0.15rem 0.5rem" }}
                onChange={handleOnChange}
                onBlur={handleOnBlur} />
            :
            inputValue
    )
}


export default function Terminal() {
    const dispatch = useAppDispatch()
    const [tablePage, setTablePage] = useState<number>(1)
    const [tablePageNumber, setTablePageNumber] = useState<number>(18)

    const [terminal, setTerminal] = useState('')
    const [desc, setDesc] = useState('描述文本')

    const terminalData = useAppSelector(state => state.cncInfoSlice.terminalData)
    const tableOperatrRow = useAppSelector(state => state.mainSlice.tableOperatrRow)
    const pageInfo = useAppSelector(state => state.cncInfoSlice.pageInfo)

    const handleEditData = (index: number) => {
        if (tableOperatrRow) {
            const update_data: TerminalSerializer = { ...terminalData[index] }
            dispatch({ type: "update_terminal_info", payload: update_data })

            dispatch(setTableOperatrRow(null))
        } else {
            dispatch(setTableOperatrRow(index))
        }
    }

    const fixtureTableHead: TableHeadItem[] = [
        {
            text: "终端ID", deleteConfirm: true
        },
        {
            text: "描述", editable: true, fn: (item: any) => {
                dispatch(changeTerminalDate({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }
        },
        {
            text: "操作"
        }
    ]

    const pageTerminalData = useMemo(() => {
        const list = [...terminalData]
        return list.slice((tablePage - 1) * tablePageNumber, tablePage * tablePageNumber)
    }, [terminalData, tablePage, tablePageNumber])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            { tooltip: "编辑数据", fn: handleEditData, element: <EditIcon sx={{ fontSize: "1.2rem" }} /> },
            { tooltip: "删除数据", fn: (i: number) => { dispatch({ type: "delete_terminal_info", payload: terminalData[i].id }) }, element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} /> }
        ]
    }

    const handleClickAddTerminalInfo = () => {
        const data: TerminalSerializer = {
            id: terminal,
            description: desc
        }

        dispatch({ type: "add_terminal_info", payload: data })
    }

    useEffect(() => {
        dispatch({ type: "get_terminal_info", payload: { limited: pageInfo.pageLimited, page: pageInfo.page } })
    }, [pageInfo.page])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue keyText={"终端ID"} value={terminal} handleOnchange={(e) => { setTerminal(e.target.value) }} keyWidth={30} />
                <CustomKeyValue keyText={"描述"} value={desc} sx={{ ml: "1rem" }} handleOnchange={(e) => { setDesc(e.target.value) }} keyWidth={30} />
                <CustomButton
                    tooltipText={"点击添加终端ID信息"}
                    buttonText={"添加"}
                    handle={() => {
                        handleClickAddTerminalInfo()
                    }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "96%" }}>
                        <CustomTables
                            tableHeadInfo={fixtureTableHead}
                            tableData={pageTerminalData}
                            size={"small"}
                            operateInfo={operateInfo}
                        />
                    </Box>
                    <CustomPagination
                        page={pageInfo.page}
                        count={pageInfo.pageCount}
                        onChange={(page) => {
                            dispatch(setCncPage(page))
                        }} />
                </Box>
            </Card>

        </Box>
    )
}