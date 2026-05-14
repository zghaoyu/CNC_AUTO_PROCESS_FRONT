import { Box, Card, useMediaQuery } from "@mui/material";
import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { useEffect, useMemo, useState } from "react";
import { FixtureSetup, setFixturePage, setFixtureSetup, setPage } from "../../features/systemSetup";
import { dateToStringYMD, dateToStringYMDHMS } from "../../utils/date";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";
import { FixtureSerializere } from "../../api/api";

export default function Fixtures() {
    const dispatch = useAppDispatch()

    const [fixtrueId, setFixtureId] = useState('')
    const [fixtrueType, setFixtureType] = useState('')
    const [queryStartTime, setQueryStartTime] = useState(new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000))
    const [queryEndTime, setQueryEndTime] = useState(new Date())

    const fixtureSetup = useAppSelector(state => state.systemSetupSlice.fixtrueSetup)
    const fixtureTypes = useAppSelector(state => state.systemSetupSlice.fixtureTypes)
    const fixturePageInfo = useAppSelector(state => state.systemSetupSlice.fixturePageInfo)
    const userInfo = useAppSelector(state => state.mainSlice.userInfo)

    const query = useMemo(() => {
        return {
            endTime: dateToStringYMD(queryEndTime),
            limit: fixturePageInfo.pageLimited,
            page: fixturePageInfo.page,
            startTime: dateToStringYMD(queryStartTime)
        }
    }, [fixturePageInfo.page, queryStartTime, queryEndTime])

    const pageFixtureSetup = useMemo(() => {
        return fixtureSetup
    }, [fixtureSetup])

    const handleAddFixture = () => {
        const user: any = userInfo

        if (fixtrueId === '') {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '夹具ID为空！', type: "error" } })
            return
        }

        if (fixtrueType === '') {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '夹具类型为空！', type: "error" } })
            return
        }

        const targetFixtrueType = fixtureTypes.find(f => f.name === fixtrueType)

        const data: FixtureSerializere = {
            fixture_id: fixtrueId,
            fixture_type: targetFixtrueType.id,
            create_time: dateToStringYMDHMS(new Date()),
            creator: user.id
        }

        dispatch({ type: "add_fixture", payload: { data: data, query: query } })
    }

    const handleDeleteFixture = (i: any) => {
        const deleteItem: any = pageFixtureSetup[i]
        if (!deleteItem) return
        dispatch({ type: "delete_fixture", payload: { id: deleteItem.fixture_id, query: query } })
    }

    useEffect(() => {
        dispatch({ type: 'get_fixtures', payload: query })
    }, [query.page])

    useEffect(() => {
        dispatch({ type: 'get_fixture_types' })
    }, [])

    useEffect(() => {
        if (fixtureTypes.length === 0) return
        setFixtureType(fixtureTypes[0].name)
    }, [fixtureTypes])

    const fixtureTableHead: TableHeadItem[] = [
        {
            text: "夹具ID", deleteConfirm: true
        },
        {
            text: "夹具类型", deleteConfirm: true
        },
        {
            text: "上传时间", deleteConfirm: true
        },
        {
            text: "上传者", deleteConfirm: true
        },
        {
            text: "操作"
        }
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            { tooltip: "删除数据", fn: handleDeleteFixture, element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} /> }
        ]
    }

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomButton
                    tooltipText={"点击查询CNC信息"}
                    buttonText={"查询"}
                    handle={() => {
                        dispatch({ type: 'get_fixtures', payload: query })
                    }}
                    variant={"contained"}
                    size={"small"} />
                <Box sx={{ ml: "1rem" }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <CustomDateTimePicker
                            title="查询开始日期"
                            keyWidth={40}
                            mode="ymd"
                            date={queryStartTime}
                            handleDateChange={(d) => { setQueryStartTime(d) }} />
                        <Box sx={{ m: "0rem 0.5rem", fontSize: "0.85rem" }}>至</Box>
                        <CustomDateTimePicker
                            title="查询结束日期"
                            keyWidth={40}
                            mode="ymd"
                            date={queryEndTime}
                            handleDateChange={(d) => { setQueryEndTime(d) }} />
                    </Box>
                </Box>
                <CustomKeyValue
                    keyText={"夹具ID"}
                    value={fixtrueId}
                    handleOnchange={(e) => { setFixtureId(e.target.value) }}
                    keyWidth={30}
                    sx={{ ml: "1rem" }} />
                <CustomKeyValue
                    keyText={"夹具类型"}
                    value={fixtrueType}
                    handleOnchange={(e) => { setFixtureType(e.target.value) }}
                    sx={{ ml: "1rem" }}
                    keyWidth={30}
                    type="select"
                    selectOptions={fixtureTypes.map(f => f.name)}
                    width="15rem" />
                <CustomButton
                    tooltipText={"点击添加夹具信息"}
                    buttonText={"添加"}
                    handle={handleAddFixture}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "96%" }}>
                        <CustomTables
                            tableHeadInfo={fixtureTableHead}
                            tableData={pageFixtureSetup}
                            size={"small"}
                            operateInfo={operateInfo}
                        />
                    </Box>
                    <CustomPagination
                        page={fixturePageInfo.page}
                        count={fixturePageInfo.pageCount}
                        onChange={(page: number) => { dispatch(setFixturePage(page)) }} />
                </Box>
            </Card>

        </Box>
    )
}