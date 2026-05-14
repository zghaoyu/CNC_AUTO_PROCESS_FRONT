import { Box, Card, useMediaQuery } from "@mui/material";
import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { useEffect, useMemo, useState } from "react";
import { FixtureSetup, setFixtureSetup } from "../../features/systemSetup";
import { dateToStringYMDHMS } from "../../utils/date";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";
import { PalletSetupLocationSlice, setPalletSetupLocation } from "../../features/palletSetup";
import { CustomDescInput } from "../CNC/zone";
import EditIcon from "@mui/icons-material/Edit"
import { setTableOperatrRow } from "../../features";

export default function Fixtures() {
    const dispatch = useAppDispatch()
    const [tablePage, setTablePage] = useState<number>(1)
    const [tablePageNumber, setTablePageNumber] = useState<number>(18)

    const palletLocationSetup = useAppSelector(state => state.palletSetupSlice.palletLocationSetup)

    const handleEditData = (index: number) => {
        dispatch(setTableOperatrRow(index))
    }

    const palletLocationSetupHead: TableHeadItem[] = [
        {
            text: "位置"
        },
        {
            text: "描述", customElement: CustomDescInput, fn: (item: any) => {
            }
        },
        {
            text: "操作"
        }
    ]

    const pagePalletLocationSetup = useMemo(() => {
        const list = [...palletLocationSetup]
        return list.slice((tablePage - 1) * tablePageNumber, tablePage * tablePageNumber)
    }, [palletLocationSetup, tablePage, tablePageNumber])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            { tooltip: "编辑数据", fn: handleEditData, element: <EditIcon sx={{ fontSize: "1.2rem" }} /> },
            { tooltip: "删除数据", fn: () => { }, element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} /> }
        ]
    }

    useEffect(() => {
        const list: PalletSetupLocationSlice[] = [
            { location: "托盘位置1", description: "托盘位置1描述", operations: null },
            { location: "托盘位置2", description: "托盘位置2描述", operations: null },
            { location: "托盘位置3", description: "托盘位置3描述", operations: null },
        ]

        dispatch(setPalletSetupLocation(list))
    }, [])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue keyText={"托盘位置"} value={undefined} keyWidth={30} />
                <CustomButton
                    tooltipText={"点击添加夹具信息"}
                    buttonText={"添加"}
                    handle={() => {

                    }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "96%" }}>
                        <CustomTables
                            tableHeadInfo={palletLocationSetupHead}
                            tableData={pagePalletLocationSetup}
                            size={"small"}
                            operateInfo={operateInfo}
                        />
                    </Box>
                    <CustomPagination
                        page={1}
                        count={Math.ceil(palletLocationSetup.length / tablePageNumber)}
                        onChange={function (page: number): void {
                            throw new Error("Function not implemented.");
                        }} />
                </Box>
            </Card>

        </Box>
    )
}