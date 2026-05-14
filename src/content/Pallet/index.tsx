import { Box, Card, Tooltip } from "@mui/material";
import { PageHeadBtnDesc } from "../../component/pageHead";
import CustomTables, { TableAddInfoProps } from "../../component/CustomTables";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import Refresh from "../../icons/Refresh.svg"
import { useEffect, useMemo, useState } from "react";
import { CustomDialogBtnInfo } from "../../component/CustomDialog";
import CustomPagination from "../../component/CustomPagination";
import AddIcon from "@mui/icons-material/Add";
import BlockIcon from '@mui/icons-material/Block';
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { addPallet, deletePallet, PalletInterface, setPallet } from "../../features/pallet";
import { deleteFixture, FixtureInterface } from "../../features/fixture";
import { dateToStringYMDHMS, recoveryYMDHMSStringToDate } from "../../utils/date";

function Pallet() {
    const dispatch = useAppDispatch()

    const [page, setPage] = useState<number>(1)
    const [pageNumber, setPageNumber] = useState<number>(18)
    const [addMode, setAddMode] = useState<boolean>(false)
    const [searchFixtureId, setSearchFixtureId] = useState<string>("")
    const [searchPalletId, setSearchPalletId] = useState<string>("")

    const palletData = useAppSelector(state => state.palletSlice.palletData)

    const fetchNewData = (data: PalletInterface) => {
        dispatch(addPallet(data))
    }

    const exitAddMode = () => {
        dispatch(deletePallet(0))
        setAddMode(false)
    }

    const handleClickAddData = () => {
        const addData: PalletInterface = {
            pallet_id: "0",
            slot_index: "0",
            fixture_id: "0",
            time: dateToStringYMDHMS(new Date()),
            create_by: "Admin",
            operations: null
        }

        const palletData_ = [...palletData]
        palletData_.unshift(addData)
        dispatch(setPallet(palletData_))

        setAddMode(true)
    }

    const handleOnEsc = (e: KeyboardEvent) => {
        if (e.key == "Escape") exitAddMode()
    }

    const currentPagePalletData = useMemo(() => {
        let list = [...palletData]

        list = palletData.filter(p => (searchFixtureId === "" || p.fixture_id.indexOf(searchFixtureId) !== -1)
            && (searchPalletId === "" || p.pallet_id.indexOf(searchPalletId) !== -1))

        return list.slice((page - 1) * pageNumber, page * pageNumber)
    }, [palletData, page, pageNumber, searchFixtureId, searchPalletId])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "删除",
                fn: (index: number) => { dispatch(deletePallet(index)) },
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />
            }
        ]
    }

    const tableHeadInfo = [
        { text: "托盘ID", showSort: true },
        { text: "槽号" },
        { text: "夹具ID", showSort: true },
        { text: "录入时间" },
        { text: "录入者" },
        { text: "操作" }
    ]

    const addInfo: TableAddInfoProps = useMemo(() => {
        return {
            addMode: addMode && page == 1,
            info: {
                pallet_id: "0",
                slot_index: "0",
                fixture_id: "0"
            }
        }
    }, [addMode, page])

    useEffect(() => {
        const newData: PalletInterface = {
            pallet_id: "0",
            slot_index: "0",
            fixture_id: "0",
            time: dateToStringYMDHMS(new Date()),
            create_by: "Admin",
            operations: null
        }

        dispatch(setPallet([newData]))
    }, [])

    useEffect(() => {
        recoveryYMDHMSStringToDate("2025-07-19 01:59:13.640")

        window.addEventListener("keydown", handleOnEsc)

        return () => {
            window.removeEventListener("keydown", handleOnEsc)
        }

    }, [palletData])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Card sx={{ height: "100%" }}>
                <Box sx={{ p: "1rem", height: "100%" }}>
                    <Box sx={{ height: "92%" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex" }}>
                                <CustomKeyValue
                                    keyText={"托盘ID"}
                                    value={searchPalletId}
                                    keyWidth={30}
                                    handleOnchange={(e) => { setSearchPalletId(e.target.value) }} />
                                <CustomKeyValue
                                    keyText={"夹具ID"}
                                    value={searchFixtureId}
                                    sx={{ ml: "1rem" }}
                                    keyWidth={30}
                                    handleOnchange={(e) => { setSearchFixtureId(e.target.value) }} />
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Tooltip title={addMode ? "退出" : "添加"} placement="top">
                                    {
                                        addMode ?
                                            <BlockIcon onClick={exitAddMode} sx={{ mr: "0.5rem", fontSize: "1.6rem" }} />
                                            :
                                            <AddIcon onClick={handleClickAddData} sx={{ mr: "0.5rem", fontSize: "1.8rem" }} />
                                    }
                                </Tooltip>
                                <Tooltip title="刷新" placement="top">
                                    <img src={Refresh} width={26} style={{ margin: "0rem 0.3rem 0rem 0.5rem", marginRight: "1rem" }}></img>
                                </Tooltip>
                            </Box>
                        </Box>
                        <CustomTables
                            size={"small"}
                            tableHeadInfo={tableHeadInfo}
                            tableData={currentPagePalletData}
                            operateInfo={operateInfo}
                            addInfo={addInfo}
                            onEnter={fetchNewData}
                            sx={{ mt: "1rem" }}
                        />
                    </Box>
                    <CustomPagination
                        page={1}
                        count={Math.ceil(palletData.length / pageNumber)}
                        onChange={(page: number) => {
                            setPage(page)
                        }} />
                </Box>
            </Card>
        </Box>
    )
}

export default Pallet