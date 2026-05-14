import { Box, Button, Card, Tooltip } from "@mui/material";
import PageHead from "../../component/pageHead";
import { styled } from "@mui/material/styles"
import CustomTable, { TableAddInfoProps } from "../../component/CustomTables";
import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import CustomDialog from "../../component/CustomDialog";
import CustonKeyValue from "../../component/CustomKeyValue";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomPagination, { CustomPaginationPosition } from "../../component/CustomPagination";
import Refresh from "../../icons/Refresh.svg";
import AddIcon from "@mui/icons-material/Add";
import BlockIcon from '@mui/icons-material/Block';
import { addFixture, deleteFixture, FixtureInterface, setFixture } from "../../features/fixture";
import { addMaterialData } from "../../features/material";
import { Height } from "@mui/icons-material";
import { recoveryYMDHMSStringToDate } from "../../utils/date";

const CustomCard = styled(Card)(({ theme }) => ({
    width: '100%',
    height: "60rem",
    mt: "1rem",
    overflow: "auto",
    scrollbarWidth: "none",
    display: "flex",
    flexWrap: "wrap"
}))

function createData(
    order_id: number,
    process_id: number,
    material_id: number,
    fixture_id: number,
    operations: null
) {
    return { order_id, process_id, material_id, fixture_id, operations };
}

function AssemblyMaterial() {
    const dispatch = useAppDispatch()

    const [searchOrderId, setSearchOrderId] = useState<string>("")
    const [searchProcessId, setSearchProcessId] = useState<string>("")
    const [searchMaterialId, setSearchMaterialId] = useState<string>("")
    const [searchFixtureId, setSearchFixtureId] = useState<string>("")
    const [addMode, setAddMode] = useState<boolean>(false)
    const [page, setPage] = useState<number>(1)
    const [pageNumber, setPageNumber] = useState<number>(18)

    const fixtureData = useAppSelector(state => state.fixtureSlice.data)

    const exitAddMode = () => {
        setAddMode(false)
        dispatch(deleteFixture(0))
    }

    const handleClickAddData = () => {
        const fixtureData_ = [...fixtureData]
        const addFixtureData: FixtureInterface = {
            fixture_id: "0",
            material_id: "0",
            order_id: "0",
            process_id: "0",
            operations: null
        }
        fixtureData_.unshift(addFixtureData)
        dispatch(setFixture(fixtureData_))

        setAddMode(true)
    }

    const fetchNewData = (data: FixtureInterface) => {
        dispatch(addFixture(data))
    }

    const handleOnEsc = (e: KeyboardEvent) => {
        if (e.key == "Escape") exitAddMode()
    }

    const fixturePageData = useMemo(() => {
        let list = [...fixtureData]
        list = fixtureData.filter(f => (searchOrderId === "" || f.order_id.indexOf(searchOrderId) != -1)
            && (searchProcessId === "" || f.process_id.indexOf(searchProcessId) != -1)
            && (searchMaterialId === "" || f.material_id.indexOf(searchMaterialId) != -1)
            && (searchFixtureId === "" || f.fixture_id.indexOf(searchFixtureId) != -1))

        return list.splice((page - 1) * pageNumber, page * pageNumber)
    }, [fixtureData, pageNumber, page, searchOrderId, searchProcessId, searchMaterialId, searchFixtureId])

    const tableHeadInfo = [
        { text: "夹具ID", showSort: true },
        { text: "材料ID", showSort: true },
        { text: "订单ID", showSort: true },
        { text: "工序ID", showSort: true },
        { text: "操作" },
    ]

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "删除",
                fn: () => { },
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />
            }
        ]
    }

    const addInfo: TableAddInfoProps = useMemo(() => {
        return {
            addMode: addMode && page == 1,
            info: {
                fixture_id: "0",
                material_id: "0",
                order_id: "0",
                process_id: "0",
            }
        }
    }, [addMode, page])

    useEffect(() => {
        const initData: FixtureInterface = {
            fixture_id: "0",
            material_id: "0",
            order_id: "0",
            process_id: "0",
            operations: null
        }

        dispatch(setFixture([initData]))
    }, [])

    useEffect(() => {
        recoveryYMDHMSStringToDate("2025-07-19 01:59:13.640")

        window.addEventListener("keydown", handleOnEsc)

        return () => {
            window.removeEventListener("keydown", handleOnEsc)
        }

    }, [fixtureData])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Card sx={{ width: '100%', height: "100%" }}>
                <Box sx={{ padding: "1rem", height: "100%" }}>
                    <Box sx={{ height: "90.1%" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                                <CustonKeyValue
                                    keyText="夹具ID"
                                    value={searchFixtureId}
                                    keyWidth={30}
                                    handleOnchange={(e) => { setSearchFixtureId(e.target.value) }} />
                                <CustonKeyValue
                                    keyText="材料ID"
                                    value={searchMaterialId}
                                    keyWidth={30}
                                    sx={{ ml: "1rem" }}
                                    handleOnchange={(e) => { setSearchMaterialId(e.target.value) }} />
                                <CustonKeyValue
                                    keyText="订单ID"
                                    value={searchOrderId}
                                    keyWidth={30}
                                    sx={{ ml: "1rem" }}
                                    handleOnchange={(e) => { setSearchOrderId(e.target.value) }} />
                                <CustonKeyValue
                                    keyText="工序ID"
                                    value={searchProcessId}
                                    keyWidth={30}
                                    sx={{ ml: "1rem" }}
                                    handleOnchange={(e) => { setSearchProcessId(e.target.value) }} />
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Tooltip title={addMode ? "删除" : "退出"} placement="top">
                                    {
                                        addMode ?
                                            <BlockIcon onClick={exitAddMode} sx={{ mr: "0.5rem", fontSize: "1.6rem" }} />
                                            :
                                            <AddIcon onClick={handleClickAddData} sx={{ mr: "0.5rem", fontSize: "1.8rem" }} />
                                    }
                                </Tooltip>
                                <Tooltip title="刷新" placement="top">
                                    <img src={Refresh} width={26} style={{ marginRight: "1rem", marginLeft: "0.5rem" }} ></img>
                                </Tooltip>
                            </Box>
                        </Box>
                        <CustomTable
                            sx={{ width: "100%", mt: "1rem" }}
                            size={"small"}
                            component={Box}
                            tableHeadInfo={tableHeadInfo}
                            tableData={fixturePageData}
                            operateInfo={operateInfo}
                            addInfo={addInfo}
                            onEnter={fetchNewData} />
                    </Box>
                    <CustomPagination
                        page={1}
                        count={Math.ceil(fixtureData.length / pageNumber)}
                        sx={{ mt: "1rem" }}
                        position={CustomPaginationPosition.right}
                        onChange={(page: number) => { setPage(page) }} />
                </Box>
            </Card>
        </Box>
    )
}

export default AssemblyMaterial