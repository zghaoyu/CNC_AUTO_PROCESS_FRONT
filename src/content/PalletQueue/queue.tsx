import { Box, Card, Divider, Grid, Tooltip } from "@mui/material";
import EventNoteIcon from '@mui/icons-material/EventNote';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useEffect, useMemo, useState } from "react";

import Assembly from "./assembly";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { setAssemblyData, setAssemblyPage, setAssemblyState } from "../../features/palletQueue";
import theme from "../../theme";
import { getSetArray } from "../../utils/arrayFN";

function PalletQueue() {
    const dispatch = useAppDispatch()

    const assemblyMode = useAppSelector(state => state.palletQueueSlice.assemblyMode)
    const assemblyList = useAppSelector(state => state.palletQueueSlice.assemblyList)
    const pageInfo = useAppSelector(state => state.palletQueueSlice.pageInfo)

    const pageAssemblyList = useMemo(() => {
        const list = [...assemblyList]
        return list
    }, [assemblyList])

    const handleClickTask = (index: number) => () => {
        dispatch(setAssemblyState(!assemblyMode))
        dispatch(setAssemblyData(pageAssemblyList[index]))
    }
    const prevPage = () => {
        if (pageInfo.page === 1) return
        dispatch(dispatch(setAssemblyPage(pageInfo.page - 1)))
    }

    const nextPage = () => {
        if (pageInfo.page === pageInfo.pageCount) return
        dispatch(dispatch(setAssemblyPage(pageInfo.page + 1)))
    }

    useEffect(() => {
        dispatch({ type: "get_pallet_queue", payload: { limit: pageInfo.pageLimited, page: pageInfo.page } })

        return () => {
            dispatch(setAssemblyState(false))
        }
    }, [])

    return (
        <>
            {
                assemblyMode ? null :
                    <Box sx={{ display: "flex", alignItems: "center", mt: "1rem", ml: "1rem" }}>
                        <Box sx={{ background: `${pageInfo.page === 1 ? "gray" : theme.palette.primary.main}`, p: "0.2rem", borderRadius: "0.3rem" }}>
                            <Tooltip title="前一页" placement="top">
                                <ArrowBackIcon sx={{ color: "white" }} onClick={prevPage} />
                            </Tooltip>
                        </Box>
                        <Box sx={{ m: "0rem 0.5rem" }}>{`当前页数： ${pageInfo.page} / 总页数： ${pageInfo.pageCount}`}</Box>
                        <Box sx={{ background: `${pageInfo.page === pageInfo.pageCount ? "gray" : theme.palette.primary.main}`, p: "0.2rem", borderRadius: "0.3rem" }}>
                            <Tooltip title="后一页" placement="top">
                                <ArrowForwardIcon sx={{ color: "white" }} onClick={nextPage} />
                            </Tooltip>
                        </Box>
                    </Box>
            }

            <Grid container sx={{ boxSizing: "border-box" }}>
                {
                    assemblyMode ?
                        <Assembly />
                        :
                        pageAssemblyList.length === 0 ?
                            <Box sx={{p: "1rem"}}>暂无数据</Box>
                            :
                            pageAssemblyList.map(((task, index) => {
                                return (
                                    <Grid key={index} size={4} sx={{ minWidth: "23rem", height: "16rem", padding: "0.5rem" }}>
                                        <Card key={index} onClick={handleClickTask(index)} sx={{ padding: "0.5rem", height: "100%", boxSizing: "border-box" }} >
                                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                                <EventNoteIcon color="primary" sx={{ fontSize: "2.5rem" }} />
                                                <Box sx={{ ml: "0.8rem" }}>
                                                    <Box sx={{ fontWeight: "bold" }}>{`${task.cnc_info.name} - ${task.cnc_task}`}</Box>
                                                    <Box sx={{ color: "orange", fontSize: "0.95rem" }}>{task.time || '暂无时间'}</Box>
                                                </Box>
                                            </Box>
                                            <Divider sx={{ m: "0.5rem 0.3rem 0.2rem" }} />
                                            <Box sx={{ p: "0.5rem 1rem" }}>
                                                <Box>
                                                    <span style={{ fontSize: "0.9rem", fontWeight: "bold" }}>{`材料总个数 : ${Object.keys(task.materials).length}`}</span>
                                                </Box>
                                                <Box sx={{ m: "0.7rem 0rem 0.5rem", fontSize: "0.9rem", fontWeight: "bold" }}>订单 - 工序列表 :</Box>
                                                <Box sx={{ maxHeight: "10rem", overflow: "auto", scrollbarWidth: "none", p: "0.5rem" }}>
                                                    {
                                                        getSetArray(task.order_info).map((item: any, index: number) => {
                                                            return (
                                                                <Card key={index} sx={{ display: "flex", alignItems: "center", mt: index == 0 ? "0rem" : "0.3rem", p: "0.6rem" }}>
                                                                    <Box sx={{ width: "50%" }}>
                                                                        <span style={{ fontSize: "0.85rem", fontWeight: "bold" }}>{`${item.order_id} - ${item.process_id}`}</span>
                                                                    </Box>
                                                                </Card>
                                                            )
                                                        })
                                                    }
                                                </Box>
                                            </Box>
                                        </Card>
                                    </Grid>
                                )
                            }))
                }
            </Grid>
        </>
    )
}

export default PalletQueue