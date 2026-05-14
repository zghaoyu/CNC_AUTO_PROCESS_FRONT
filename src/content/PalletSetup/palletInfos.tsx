import { Box, Card } from "@mui/material";
import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { useEffect, useMemo, useState } from "react";
import CustomPagination from "../../component/CustomPagination";
import { PalletsSetup, setPalletSetup } from "../../features/systemSetup";
import { dateToStringYMDHMS } from "../../utils/date";
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import AddIcon from "@mui/icons-material/Add"
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import CustomDialog, { CustomDialogBtnInfo } from "../../component/CustomDialog";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";

interface PalletType {
    pallet_type: string;
    fixture_type: string;
    slot_number: string;
}

export default function Pallets() {
    const dispatch = useAppDispatch()

    const [tablePage, setTablePage] = useState<number>(1)
    const [tablePageNumber, setTablePageNumber] = useState<number>(11)
    const [palletTypeList, setPalletTypeList] = useState<PalletType[]>([])
    const [addMode, setAddMode] = useState<boolean>(false)
    const [palletAddInfo, setPalletAddInfo] = useState<PalletType>({ pallet_type: "", fixture_type: "", slot_number: "" })
    const [palletTypeDialog, setPalletTypeDialog] = useState<boolean>(false)

    const palletSetup = useAppSelector(state => state.systemSetupSlice.palletSetup)

    const pagePalletSetup = useMemo(() => {
        const list = [...palletSetup]
        return list.slice((tablePage - 1) * tablePageNumber, tablePage * tablePageNumber)
    }, [palletSetup, tablePage, tablePageNumber])

    const pageTableHead: TableHeadItem[] = [
        { text: "托盘ID" },
        { text: "托盘类型" },
        { text: "槽数" },
        { text: "操作" },
    ]

    const pageOperateInfo = {
        pointer: "操作",
        fn_list: [
            { tooltip: "修改信息", fn: () => { }, element: <EditIcon color="primary" sx={{ fontSize: "1.1rem" }} /> },
            { tooltip: "删除信息", fn: () => { }, element: <DeleteIcon color="error" sx={{ fontSize: "1.1rem" }} /> }
        ]
    }

    const palletTypeSetupDialogBtns: CustomDialogBtnInfo[] = [
        { text: "确认", handle: () => { setPalletTypeDialog(false) } },
        { text: "取消", handle: () => { setPalletTypeDialog(false) } }
    ]

    useEffect(() => {
        const list: PalletsSetup[] = [
            { workstation: "1", pallet_type: "托盘类型1", slot_number: "6", operations: null },
            { workstation: "2", pallet_type: "托盘类型1", slot_number: "6", operations: null },
            { workstation: "3", pallet_type: "托盘类型2", slot_number: "12", operations: null }
        ]

        dispatch(setPalletSetup(list))
        setPalletTypeList([
            { pallet_type: "托盘类型1", fixture_type: "夹具类型1", slot_number: "6" },
            { pallet_type: "托盘类型2", fixture_type: "夹具类型2", slot_number: "6" },
            { pallet_type: "托盘类型3", fixture_type: "夹具类型3", slot_number: "6" }
        ])
    }, [])

    return (
        <Box sx={{ height: "100%", p: "1rem", boxSizing: "border-box", fontSize: "0.85rem" }}>
            <Box sx={{ display: "flex" }}>
                <CustomButton
                    tooltipText={"点击配置托盘类型"}
                    buttonText={"托盘类型配置"}
                    variant={"contained"}
                    handle={() => {
                        setPalletTypeDialog(true)
                    }}
                    size={"small"}
                    sx={{ width: "8rem" }} />
                <CustomKeyValue keyText={"托盘ID"} value={undefined} keyWidth={30} sx={{ ml: "1rem" }} />
                <CustomKeyValue keyText={"托盘类型"} value={undefined} keyWidth={30} sx={{ ml: "1rem" }} type="select" width="15rem" />
                {/* <CustomKeyValue keyText={"槽数"} value={undefined} keyWidth={30} sx={{ ml: "1rem" }} width="15rem" /> */}
                <CustomButton
                    tooltipText={"点击添加托盘数据"}
                    buttonText={"添加"}
                    handle={() => {

                    }}
                    variant={"contained"}
                    sx={{ ml: "1rem" }}
                    size={"small"} />
            </Box>
            <CustomDialog
                dialogTitle={"托盘类型配置"}
                open={palletTypeDialog}
                handleClose={() => {
                    setPalletTypeDialog(false)
                }}
                btnInfos={palletTypeSetupDialogBtns}
                maxWidth={"lg"}>
                <Box sx={{ width: "40rem", backgroundColor: "white", boxSizing: "border-box", fontWeight: "bold", fontSize: "0.85rem" }}>
                    <Box sx={{ width: "100%", border: "1px solid #efefef", display: "flex", boxSizing: "border-box" }}>
                        <Box sx={{ width: "25%", p: "0.5rem 1rem" }}>托盘类型</Box>
                        <Box sx={{ width: "25%", p: "0.5rem 1rem", borderLeft: "1px solid #efefef", borderRight: "1px solid #efefef" }}>夹具类型</Box>
                        <Box sx={{ width: "25%", p: "0.5rem 1rem", borderRight: "1px solid #efefef" }}>槽号</Box>
                        <Box sx={{ width: "25%", p: "0.5rem 1rem" }}>操作</Box>
                    </Box>
                    <Box sx={{ overflow: "auto", scrollbarWidth: "none", maxHeight: "15rem" }}>
                        {
                            addMode ?
                                <Box sx={{ display: "flex", width: "100%", border: "1px solid #efefef", borderTop: "none", boxSizing: "border-box" }}>
                                    <Box sx={{ width: "25%", p: "0.5rem" }}>
                                        <input
                                            autoFocus
                                            placeholder="夹具类型"
                                            value={palletAddInfo.fixture_type}
                                            style={{
                                                width: "100%",
                                                height: "1.5rem",
                                                border: "none",
                                                padding: "0rem 0.5rem",
                                                boxSizing: "border-box",
                                                fontSize: "0.85rem"
                                            }} />
                                    </Box>
                                    <Box sx={{ width: "25%", p: "0.5rem", borderLeft: "1px solid #efefef", borderRight: "1px solid #efefef" }}>
                                        <input
                                            placeholder="托盘类型"
                                            value={palletAddInfo.pallet_type}
                                            style={{
                                                width: "100%",
                                                height: "1.5rem",
                                                border: "none",
                                                padding: "0rem 0.5rem",
                                                boxSizing: "border-box",
                                                fontSize: "0.85rem"
                                            }} />
                                    </Box>
                                    <Box sx={{ width: "25%", p: "0.5rem", borderRight: "1px solid #efefef" }}>
                                        <input
                                            placeholder="槽数"
                                            value={palletAddInfo.slot_number}
                                            style={{
                                                width: "100%",
                                                height: "1.5rem",
                                                border: "none",
                                                padding: "0rem 0.5rem",
                                                boxSizing: "border-box",
                                                fontSize: "0.85rem"
                                            }} />
                                    </Box>
                                    <Box sx={{ width: "25%", p: "0.5rem" }}>
                                        <CheckIcon sx={{ fontSize: "1.1rem", color: "green", ml: "1rem" }} onClick={() => { setAddMode(false) }} />
                                        <ClearIcon sx={{ fontSize: "1.1rem", color: "red", ml: "1rem" }} onClick={() => { setAddMode(false) }} />
                                    </Box>
                                </Box>
                                :
                                null
                        }
                        {
                            palletTypeList.map((p, i) => {
                                return (
                                    <Box key={i} sx={{ display: "flex", width: "100%", border: "1px solid #efefef", borderTop: "none", boxSizing: "border-box" }}>
                                        <Box sx={{ width: "25%", p: "0.5rem" }}>
                                            <input
                                                value={p.pallet_type}
                                                onChange={() => { }}
                                                style={{
                                                    width: "100%",
                                                    height: "1.5rem",
                                                    border: "none",
                                                    padding: "0rem 0.5rem",
                                                    boxSizing: "border-box"
                                                }} />
                                        </Box>
                                        <Box sx={{ width: "25%", borderLeft: "1px solid #efefef", borderRight: "1px solid #efefef", p: "0.5rem" }}>
                                            <select
                                                value={p.fixture_type}
                                                onChange={() => { }}
                                                style={{
                                                    width: "100%",
                                                    height: "1.5rem",
                                                    border: "none",
                                                    padding: "0rem 0.25rem",
                                                    boxSizing: "border-box",
                                                    backgroundColor: "white"
                                                }}>
                                                <option>夹具类型1</option>
                                                <option>夹具类型2</option>
                                                <option>夹具类型3</option>
                                            </select>
                                        </Box>
                                        <Box sx={{ width: "25%", p: "0.5rem", borderRight: "1px solid #efefef" }}>
                                            <input
                                                value={p.slot_number}
                                                onChange={() => { }}
                                                style={{
                                                    width: "100%",
                                                    height: "1.5rem",
                                                    border: "none",
                                                    padding: "0rem 0.5rem",
                                                    boxSizing: "border-box"
                                                }} />
                                        </Box>
                                        <Box sx={{ p: "0.5rem", width: "25%", display: "flex", alignItems: "center" }}>
                                            <DeleteIcon sx={{ fontSize: "1.1rem", ml: "1rem" }} color="error" />
                                        </Box>
                                    </Box>
                                )
                            })
                        }
                    </Box>
                    <Box sx={{ border: "1px solid #efefef", borderTop: "none", textAlign: "center", p: '0.25rem 0rem' }}  >
                        <AddIcon sx={{ width: "100%", fontSize: "1.2rem" }} color="primary" onClick={() => { setAddMode(true) }} />
                    </Box>
                </Box>
            </CustomDialog>
            <Card sx={{ p: "1rem", mt: "1rem", height: "90.2%" }}>
                <Box sx={{ height: "95%" }}>
                    <CustomTables
                        tableHeadInfo={pageTableHead}
                        tableData={pagePalletSetup}
                        ceilWidth={[20, 20, 10, 20, 10, 20]}
                        size={"small"}
                        operateInfo={pageOperateInfo} />
                </Box>
                <CustomPagination
                    page={1}
                    count={Math.ceil(palletSetup.length / tablePageNumber)}
                    onChange={(page: number) => {
                        setTablePage(page)
                    }} />
            </Card>
        </Box>
    )
}