import { Box, Card, Grid } from "@mui/material";

import { useEffect, useMemo, useState } from "react";

import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { setAssemblyState } from "../../features/palletQueue";

import MaterialList from "./index"

export interface MaterialInfo {
    material: string;
    fixture: string;
    slot_index: number;
    errorText: string;
    showError: boolean;
}

export default function Assembly() {
    const dispatch = useAppDispatch()

    const assemblyData = useAppSelector(state => state.palletQueueSlice.assemblydata)

    const orderProcessMaterialInfo = useMemo(() => {
        const data = { ...assemblyData.materials }
        const list: any[] = []

        Object.keys(assemblyData.materials).forEach((k: any) => {
            data[k].forEach((m: any) => {
                const targetIndex = list.findIndex(l => l.order_id === m.order_id && l.process_id === m.process_id)
                if (targetIndex !== -1) {
                    list.splice(targetIndex, 1, { ...list[targetIndex], material_list: [...list[targetIndex].material_list, k] })
                } else {
                    list.push({ production_order_id: m.production_order_id, order_id: m.order_id, process_id: m.process_id, material_list: [k] })
                }
            })
        })

        return list
    }, [assemblyData])

    useEffect(() => {
        dispatch({ type: "get_assembly_info", payload: assemblyData.id })
    }, [assemblyData])

    return (
        <Box sx={{ height: "100%", boxSizing: "border-box", width: "100%", m: "0rem 0.5rem" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", p: "0.5rem 0.5rem 0rem" }}>
                <Box sx={{ width: "50%" }}>
                    <Box>
                        <Box sx={{ fontSize: "1.3rem", fontWeight: "bold" }}>{`${assemblyData.cnc_info.name} - ${assemblyData.cnc_task}`}</Box>
                        <Box sx={{ fontSize: "0.95rem", color: "orange" }}>{`预估任务开始时间 : ${assemblyData.time || "暂无时间"}`}</Box>
                    </Box>
                </Box>
                <Box sx={{ width: "50%", display: "flex", justifyContent: "flex-end" }}>
                    <CustomButton
                        tooltipText={"点击返回托盘队列"}
                        buttonText={"返回"}
                        handle={() => {
                            dispatch(setAssemblyState(false))
                        }}
                        variant={"contained"} />
                </Box>
            </Box>

            <Card sx={{ m: "0.5rem 0.5rem 0.5rem", p: "0.5rem", fontSize: "0.85rem", boxSizing: "border-box" }}>
                <Box sx={{ display: "flex", alignItems: "center", width: "100%", boxSizing: "border-box" }}>
                    <Box sx={{
                        width: "17%",
                        borderTop: "1px solid #efefef",
                        borderLeft: "1px solid #efefef",
                        borderBottom: "1px solid #efefef",
                        padding: "0.3rem"
                    }} >订单 - 工序</Box>
                    <Box sx={{
                        width: "83%",
                        borderTop: "1px solid #efefef",
                        borderRight: "1px solid #efefef",
                        borderLeft: "1px solid #efefef",
                        borderBottom: "1px solid #efefef",
                        padding: "0.3rem"
                    }} >材料</Box>
                </Box>
                <Box sx={{ maxHeight: "15rem", overflow: "auto", scrollbarWidth: "none" }}>
                    {
                        orderProcessMaterialInfo.map((m: any, i: number) => {
                            return (
                                <Box key={i} sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    borderBottom: "1px solid #efefef",
                                    borderLeft: "1px solid #efefef"
                                }}>
                                    <Box sx={{
                                        width: "17%",
                                        padding: "0rem 0.3rem"
                                    }}>{`${m.order_id} - ${m.process_id}`}</Box>
                                    <Box sx={{
                                        width: "83%",
                                        display: "flex",
                                        alignItems: "center",
                                        flexWrap: "wrap",
                                        borderLeft: "1px solid #efefef",
                                        borderRight: "1px solid #efefef",
                                        padding: "0rem 0.3rem"
                                    }}>
                                        {
                                            m.material_list.length === 0 ?
                                                <Box sx={{
                                                    width: "7rem",
                                                    p: "0.5rem",
                                                    m: "0.3rem 0.5rem 0.3rem 0rem",
                                                    borderRadius: "0.3rem",
                                                    border: "1px solid #efefef",
                                                    fontSize: "0.8rem",
                                                    textAlign: "center"
                                                }} >
                                                    暂无材料数据
                                                </Box>
                                                :
                                                m.material_list.map((item: any, index: number) => {
                                                    return (
                                                        <Box sx={{
                                                            // width: "7rem",
                                                            p: "0.5rem",
                                                            m: "0.3rem 0.5rem 0.3rem 0rem",
                                                            borderRadius: "0.3rem",
                                                            border: "1px solid #efefef",
                                                            fontSize: "0.8rem",
                                                            textAlign: "center"
                                                        }} key={index} >
                                                            {item}
                                                        </Box>
                                                    )
                                                })
                                        }
                                    </Box>
                                </Box>
                            )
                        })
                    }
                </Box>
            </Card>

            {/* <MaterialList sx={{ fontSize: "1rem", p: "0.5rem", m: "1rem 0.5rem" }} image_container_height={35} /> */}
        </Box>
    )
}