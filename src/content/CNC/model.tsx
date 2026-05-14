import { Box, Card } from "@mui/material";
import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { useEffect, useMemo, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete"
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import { changeModelData } from "../../features/cncInfo";
import { setTableOperatrRow } from "../../features";
import EditIcon from "@mui/icons-material/Edit"
import { ModelSerializer, PatchedModelUpdateSerializer } from "../../api/api";
import { setCncPage } from "../../features/cncInfo";

export default function Model() {
    const dispatch = useAppDispatch()
    const [tablePage, setTablePage] = useState<number>(1)
    const [tablePageNumber, setTablePageNumber] = useState<number>(18)
    const [manufacturer, setManufacturer] = useState('')
    const [model, setModel] = useState('')
    const [description, setDescription] = useState('描述文本')

    const modelData = useAppSelector(state => state.cncInfoSlice.modelData)
    const tableOperatrRow = useAppSelector(state => state.mainSlice.tableOperatrRow)
    const pageInfo = useAppSelector(state => state.cncInfoSlice.pageInfo)

    const handleEditData = (index: number) => {
        if (tableOperatrRow) {
            dispatch(setTableOperatrRow(null))
            const data: PatchedModelUpdateSerializer = {
                id: modelData[index].id,
                description: modelData[index].description
            }
            dispatch({ type: "update_model_info", payload: data })
        } else {
            dispatch(setTableOperatrRow(index))
        }
    }

    const modelTableHead: TableHeadItem[] = [
        {
            text: "厂商", deleteConfirm: true
        },
        {
            text: "型号", deleteConfirm: true
        },
        {
            text: "描述", editable: true, fn: (item: any) => {
                dispatch(changeModelData({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }
        },
        {
            text: "操作"
        }
    ]

    const pageModelData = useMemo(() => {
        return modelData.map((m => {
            const { id, ...rest } = m
            return rest
        }))
    }, [modelData])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "编辑数据",
                fn: handleEditData,
                element: <EditIcon color="primary" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "编辑CNC型号信息"
            },
            {
                tooltip: "删除数据",
                fn: (i: number) => { dispatch({ type: "delete_model_info", payload: modelData[i].id }) },
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "删除CNC型号信息"
            }
        ]
    }

    const handleClickAddModel = () => {
        if (!manufacturer || !model) {
            const errMsg = !manufacturer ? '厂商不能为空！' : "型号不能为空！"
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: errMsg, type: "error" } })
            return
        }

        const data: ModelSerializer = {
            manufacturer: manufacturer,
            model: model,
            description: description
        }

        dispatch({ type: "add_model_info", payload: data })
    }

    useEffect(() => {
        dispatch({ type: "get_model_info", payload: { limited: pageInfo.pageLimited, page: pageInfo.page } })
    }, [pageInfo.page])

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomKeyValue keyText={"厂商"} value={manufacturer} handleOnchange={(e) => { setManufacturer(e.target.value) }} keyWidth={30} />
                <CustomKeyValue keyText={"型号"} value={model} handleOnchange={(e) => { setModel(e.target.value) }} sx={{ ml: "1rem" }} keyWidth={30} width="15rem" />
                <CustomKeyValue keyText={"描述"} value={description} handleOnchange={(e) => { setDescription(e.target.value) }} sx={{ ml: "1rem" }} keyWidth={30} width="15rem" />
                <CustomButton
                    tooltipText={"点击添加模型信息"}
                    buttonText={"添加"}
                    handle={() => {
                        handleClickAddModel()
                    }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "96%" }}>
                        <CustomTables
                            tableHeadInfo={modelTableHead}
                            tableData={pageModelData}
                            size={"small"}
                            operateInfo={operateInfo}
                        />
                    </Box>
                    <CustomPagination
                        page={pageInfo.page}
                        count={pageInfo.pageCount}
                        onChange={(page: number) => { dispatch(setCncPage(page)) }} />
                </Box>
            </Card>

        </Box>
    )
}