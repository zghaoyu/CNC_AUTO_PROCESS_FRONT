import { Box, Card, useMediaQuery } from "@mui/material";
import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { useEffect, useMemo, useState } from "react";
import { FlightSetup, setFlightSetup } from "../../features/systemSetup";
import { dateToStringYMDHMS } from "../../utils/date";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";

export default function Fixtures() {
    const dispatch = useAppDispatch()
    const [tablePage, setTablePage] = useState<number>(1)
    const [tablePageNumber, setTablePageNumber] = useState<number>(18)

    const flightSetup = useAppSelector(state => state.systemSetupSlice.flightSetup)

    const fixtureTableHead: TableHeadItem[] = [
        {
            text: "班次"
        },
        {
            text: "开始时间"
        },
        {
            text: "结束时间"
        },
        {
            text: "操作"
        }
    ]

    const pageflightSetup = useMemo(() => {
        const list = [...flightSetup]
        return list.slice((tablePage - 1) * tablePageNumber, tablePage * tablePageNumber)
    }, [flightSetup, tablePage, tablePageNumber])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            { tooltip: "删除数据", fn: () => { }, element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} /> }
        ]
    }

    useEffect(() => {
        const list: FlightSetup[] = [
            { flight: "早班", start_time: "08:00:00", end_time: "17:00:00", operations: null },
            { flight: "晚班", start_time: "12:00:00", end_time: "21:00:00", operations: null }
        ]

        dispatch(setFlightSetup(list))
    }, [])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue keyText={"班次"} value={undefined} keyWidth={30} />
                {/* <CustomDateTimePicker title={"开始时间"} keyWidth={40} sx={{ ml: "1rem" }} titleSize={"0.85rem"} />
                <CustomDateTimePicker title={"结束时间"} keyWidth={40} sx={{ ml: "1rem" }} titleSize={"0.85rem"} /> */}
                <CustomButton
                    tooltipText={"点击添加班次信息"}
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
                            tableHeadInfo={fixtureTableHead}
                            tableData={pageflightSetup}
                            size={"small"}
                            operateInfo={operateInfo} />
                    </Box>
                    <CustomPagination
                        page={1}
                        count={Math.ceil(flightSetup.length / tablePageNumber)}
                        onChange={function (page: number): void {
                            throw new Error("Function not implemented.");
                        }} />
                </Box>
            </Card>

        </Box>
    )
}