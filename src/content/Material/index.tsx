import { Box, Card } from "@mui/material";
import CustomTables, { CustomHeadElementProps, TableHeadItem } from "../../component/CustomTables";
import CustomPagination from "../../component/CustomPagination";
import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import { dateToStringYMD, dateToStringYMDHMS } from "../../utils/date";
import { addMaterialData, MaterialInterface, setMaterialPage, setMaterialQueryEndTime, setMaterialQueryStartTime } from "../../features/material";
import CustomButton from "../../component/CustomButton";
import { resetInputError } from "../../features";
import CustomDateTimePicker from "../../component/CustomDateTimePicker";

function Material() {
    const dispatch = useAppDispatch()

    const [yieldNumber, setYieldNumber] = useState(1)
    const [orderId, setOrderId] = useState('')

    const materialData = useAppSelector(state => state.materialSlice.materialData)
    const pageInfo = useAppSelector(state => state.materialSlice.pageInfo)
    const materialId = useAppSelector(state => state.materialSlice.material_id)
    const inputError = useAppSelector(state => state.mainSlice.inputError)
    const userInfo = useAppSelector(state => state.mainSlice.userInfo)

    const query = useMemo(() => {
        return {
            endTime: dateToStringYMD(pageInfo.queryEndTime),
            startTime: dateToStringYMD(pageInfo.queryStartTime),
            limit: pageInfo.pageLimited,
            page: pageInfo.page,
        }
    }, [pageInfo.page, pageInfo.queryStartTime, pageInfo.queryEndTime])

    const orderTableData = useMemo(() => {
        let tableData1_ = [...materialData]

        return tableData1_
    }, [materialData])

    const handleDeleteData = (index: number) => {
        dispatch({ type: "delete_material", payload: { id: materialData[index].id, query: query } })
    }

    const handleOrderTablePageChange = (page: number) => {
        dispatch(setMaterialPage(page))
    }

    const handleClickAddData = () => {
        const user: any = userInfo
        const initData: any = {
            id: materialId,
            order_id: orderId,
            yield_number: yieldNumber,
            create_time: dateToStringYMDHMS(new Date()),
            creator: user.id
        }

        dispatch({ type: "add_materials", payload: { data: initData, query: query } })
    }

    const fetchNewData = (data: MaterialInterface) => {
        dispatch(addMaterialData(data))
    }

    const handleClickBind = () => {
        if (materialId === '') {
            dispatch({ type: 'main/setOpenSnackbar', payload: { open: true, message: '材料ID不能为空！', type: "error" } })
            return
        }

        if (orderId === '') {
            dispatch({ type: 'main/setOpenSnackbar', payload: { open: true, message: '订单ID不能为空！', type: "error" } })
            return
        }

        if (yieldNumber <= 0) {
            dispatch({ type: 'main/setOpenSnackbar', payload: { open: true, message: '产量数据错误！', type: "error" } })
            return
        }

        handleClickAddData()
    }

    const handleGerneratorMaterialId = () => {
        if (!orderId) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: "请先输入订单ID", type: "error" } })
            return
        }

        dispatch({ type: "get_material_id", payload: orderId })
    }

    const orderOperateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "删除",
                fn: handleDeleteData,
                element: <DeleteIcon color="error" sx={{ fontSize: "1.1rem" }} />
            }
        ]

    }

    useEffect(() => {
        dispatch({ type: "get_materials", payload: query })

        return () => {
            dispatch(resetInputError())
        }
    }, [query.page])

    const tableHeadInfo: TableHeadItem[] = [
        {
            text: "材料ID",
            showSort: true,
            deleteConfirm: true
        },
        {
            text: "订单ID",
            showSort: true,
            deleteConfirm: true
        },
        { text: "产量", deleteConfirm: true },
        { text: "绑定时间", deleteConfirm: true },
        { text: "创建者", deleteConfirm: true },
        { text: "操作" }
    ]

    return (
        <Box sx={{ padding: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomButton
                    tooltipText={"查询"}
                    buttonText={"查询"}
                    handle={() => { dispatch({ type: "get_materials", payload: query }) }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ mr: "1rem" }} />
                <CustomDateTimePicker
                    title="查询开始日期"
                    keyWidth={40}
                    mode="ymd"
                    date={pageInfo.queryStartTime}
                    handleDateChange={(d) => { dispatch(setMaterialQueryStartTime(d)) }} />
                <Box sx={{ m: "0rem 0.5rem", fontSize: "0.85rem" }}>至</Box>
                <CustomDateTimePicker
                    title="查询结束日期"
                    keyWidth={40}
                    mode="ymd"
                    date={pageInfo.queryEndTime}
                    handleDateChange={(d) => { dispatch(setMaterialQueryEndTime(d)) }} />
                <CustomKeyValue
                    keyText={"订单ID"}
                    keyWidth={30}
                    value={orderId}
                    handleOnchange={(e) => { setOrderId(e.target.value) }}
                    width="15rem"
                    error={inputError.error}
                    sx={{ ml: "1rem" }} />
                <CustomKeyValue
                    keyText={"材料ID"}
                    keyWidth={30}
                    value={materialId}
                    width="15rem"
                    sx={{ ml: "1rem" }} />
                <CustomButton
                    tooltipText={"生成材料条形码并打印"}
                    buttonText={"生成"}
                    handle={handleGerneratorMaterialId}
                    variant={"contained"}
                    sx={{ ml: "1rem", width: "4rem" }}
                    size={"small"} />
                <CustomKeyValue
                    keyText={"产量"}
                    keyWidth={30}
                    value={yieldNumber}
                    width="10rem"
                    handleOnchange={(e) => { setYieldNumber(e.target.value) }}
                    sx={{ ml: "1rem" }}
                    inputType={'number'} />
                <CustomButton
                    tooltipText={"绑定材料和订单"}
                    buttonText={"绑定并打印"}
                    handle={handleClickBind}
                    variant={"contained"}
                    sx={{ ml: "1rem", width: "6rem" }}
                    size={"small"} />
            </Box>
            <Card sx={{ width: "100%", height: "94.1%", mt: "0.9rem" }}>
                <Box sx={{ p: "1rem 1rem 0rem", height: "100%" }}>
                    <Box sx={{ height: "92.5%" }}>
                        <CustomTables
                            tableHeadInfo={tableHeadInfo}
                            tableData={orderTableData}
                            size="small"
                            ceilWidth={[25, 25, 10, 20, 10, 10]}
                            operateInfo={orderOperateInfo}
                            onEnter={fetchNewData} />
                    </Box>
                    <CustomPagination
                        page={pageInfo.page}
                        count={pageInfo.pageCount}
                        onChange={handleOrderTablePageChange} />
                </Box>
            </Card>
        </Box>
    )
}

export default Material