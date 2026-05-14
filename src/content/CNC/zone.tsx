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
import { changeZoneDate, CncZoneinterface, setCncZone } from "../../features/cncInfo";
import { setTableOperatrRow } from "../../features";
import EditIcon from "@mui/icons-material/Edit"
import { ZoneSerializer } from "../../api/api";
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

        const update_data: ZoneSerializer = { ...props.row, description: inputValue }
        props.dispatch({ type: "update_zone_info", payload: update_data })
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

export default function Zone() {
    const dispatch = useAppDispatch()
    const [tablePage, setTablePage] = useState<number>(1)
    const [tablePageNumber, setTablePageNumber] = useState<number>(18)
    const [zone, setZone] = useState('')
    const [desc, setDesc] = useState('描述文本')
    const zoneData = useAppSelector(state => state.cncInfoSlice.zoneData)

    const tableOperatrRow = useAppSelector(state => state.mainSlice.tableOperatrRow)
    const pageInfo = useAppSelector(state => state.cncInfoSlice.pageInfo)

    const handleEditData = (index: number) => {
        dispatch(setTableOperatrRow(index))

        const update_data: ZoneSerializer = { ...zoneData[index] }
        dispatch({ type: "update_zone_info", payload: update_data })
    }

    const handleDeleteData = (index: number) => {
        dispatch({ type: "delete_zone_info", payload: zoneData[index].name })
    }

    const zoneDataHead: TableHeadItem[] = [
        {
            text: "区域", deleteConfirm: true
        },
        {
            text: "描述", editable: true, fn: (item: any) => {
                dispatch(changeZoneDate({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }
        },
        {
            text: "操作"
        }
    ]

    const pageZoneData = useMemo(() => {
        const list = [...zoneData]
        return list.slice((tablePage - 1) * tablePageNumber, tablePage * tablePageNumber)
    }, [zoneData, tablePage, tablePageNumber])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "编辑",
                fn: handleEditData,
                element: <EditIcon color="primary" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "编辑CNC区域信息"
            },
            {
                tooltip: "删除",
                fn: handleDeleteData,
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "删除CNC区域信息"
            }
        ]
    }

    const onClickAddZone = () => {
        if (!zone) {
            const errMsg = "区域名称不能为空！"
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: errMsg, type: "error" } })
            return
        }

        const data: ZoneSerializer = {
            name: zone,
            description: desc
        }

        dispatch({ type: "add_zone_info", payload: data })
    }

    useEffect(() => {
        dispatch({ type: "get_zone_info", payload: { limited: pageInfo.pageLimited, page: pageInfo.page } })
    }, [pageInfo.page])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue keyText={"区域"} value={zone} handleOnchange={(e) => { setZone(e.target.value) }} keyWidth={30} />
                <CustomKeyValue keyText={"描述"} value={desc} sx={{ ml: "1rem" }} handleOnchange={(e) => { setDesc(e.target.value) }} keyWidth={30} />
                <CustomButton
                    tooltipText={"点击添加区域信息"}
                    buttonText={"添加"}
                    handle={() => { onClickAddZone() }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "96%" }}>
                        <CustomTables
                            tableHeadInfo={zoneDataHead}
                            tableData={pageZoneData}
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