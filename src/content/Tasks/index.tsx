import { Accordion, AccordionDetails, AccordionSummary, Box, Divider, Grid, Typography } from "@mui/material";
import "react-big-calendar/lib/css/react-big-calendar.css"
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useEffect, useState } from "react";
import { CncTask, setCncTaskData } from "../../features/cnctask";
import { dateToStringYMDHMS } from "../../utils/date";
import { generateChart, getCurrentTaskProcessUseOptions } from "../../utils/echart";
import { LegendComponent, TitleComponent, TooltipComponent } from "echarts/components";
import { PieChart } from "echarts/charts";
import { CanvasRenderer } from "echarts/renderers";
import { LabelLayout } from "echarts/features";
import CustomState, { CustomStateEnum } from "../../component/CustomState";
import CustomSearch from "../../component/CustomSearch";
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import Calendar from "./calendar copy"
// import Calendar from "./calendar"
import { CNCCurrentTaskProcessUseList } from "../../utils/calendar";

function CncTasks() {
    const dispatch = useAppDispatch()

    const [calendarMode, setCalendarMode] = useState<boolean>(false)

    const cncTaskData = useAppSelector(state => state.cncTaskSlice.initialCncTaskData)

    useEffect(() => {
        const list: CncTask[] = [
            {
                cncName: "CNC 1",
                task_desc: [
                    {
                        taskName: "task 1",
                        start: "2025-08-14 02:30:00",
                        end: "2025-08-14 08:00:00",
                        process: 100.0,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "finished",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            }
                        ]
                    },
                    {
                        taskName: "task 2",
                        start: "2025-08-14 09:00:00",
                        end: "2025-08-14 13:00:00",
                        process: 0,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "pending",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            },
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM02",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            },
                            {
                                order_id: "DHY601305250010272",
                                process_id: "SM01",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            }
                        ]
                    },
                    {
                        taskName: "task 3",
                        start: "2025-08-14 15:20:00",
                        end: "2025-08-14 18:00:00",
                        process: 0.0,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "pending",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            }
                        ]
                    }
                ]
            },
            {
                cncName: "CNC 2",
                task_desc: [
                    {
                        taskName: "task 4",
                        start: "2025-08-14 00:00:00",
                        end: "2025-08-14 6:00:00",
                        process: 100,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "finished",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            },
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM02",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            },
                            {
                                order_id: "DHY601305250010272",
                                process_id: "SM01",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            }
                        ]
                    },
                    {
                        taskName: "task 5",
                        start: "2025-08-14 07:00:00",
                        end: "2025-08-14 11:00:00",
                        process: 30,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "running",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            },
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM02",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            },
                            {
                                order_id: "DHY601305250010272",
                                process_id: "SM01",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            }
                        ]
                    },
                    {
                        taskName: "task 6",
                        start: "2025-08-14 12:00:00",
                        end: "2025-08-14 20:00:00",
                        process: 50,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "pending",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            },
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM02",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            },
                            {
                                order_id: "DHY601305250010272",
                                process_id: "SM01",
                                material_ids: ["S0162725003-020", "S0162725003-021", "S0162725003-023"]
                            }
                        ]
                    }
                ]
            },
            {
                cncName: "CNC 3",
                task_desc: [
                    {
                        taskName: "task 7",
                        start: "2025-08-14 09:00:00",
                        end: "2025-08-14 12:00:00",
                        process: 50,
                        emistate_time: dateToStringYMDHMS(new Date()),
                        state: "running",
                        desc: [
                            {
                                order_id: "DHY601305250010271",
                                process_id: "SM01",
                                material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"]
                            }
                        ]
                    }
                ]
            },
            { cncName: "CNC 4", task_desc: [{ taskName: "task 8", start: "2025-08-14 14:00:00", end: "2025-08-14 20:00:00", process: 10, emistate_time: dateToStringYMDHMS(new Date()), state: "running", desc: [{ order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] }] }] },
            { cncName: "CNC 5", task_desc: [{ taskName: "task 9", start: "2025-08-14 02:00:00", end: "2025-08-14 10:00:00", process: 0, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [{ order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] }] }] },
            { cncName: "CNC 6", task_desc: [{ taskName: "task 10", start: "2025-08-14 10:00:00", end: "2025-08-14 14:00:00", process: 60, emistate_time: dateToStringYMDHMS(new Date()), state: "running", desc: [{ order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] }] }] },
            { cncName: "CNC 7", task_desc: [{ taskName: "task 11", start: "2025-08-14 01:00:00", end: "2025-08-14 6:00:00", process: 0, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [{ order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] }] }] },
            { cncName: "CNC 8", task_desc: [{ taskName: "task 12", start: "2025-08-14 09:00:00", end: "2025-08-14 18:00:00", process: 20, emistate_time: dateToStringYMDHMS(new Date()), state: "running", desc: [{ order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] }] }] },
            // { cncName: "CNC 9", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 10", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 11", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 12", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 13", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 14", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 15", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 16", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 17", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 18", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]},
            // { cncName: "CNC 19", task_desc: [{ taskName: "task 5", start: "2025-08-14 09:00:00", end: "2025-08-14 12:00:00", process: 50, emistate_time: dateToStringYMDHMS(new Date()), state: "pending", desc: [ { order_id: "DHY601305250010271", process_id: "SM01", material_ids: ["S0162725003-010", "S0162725003-011", "S0162725003-013"] } ] }]}
        ]

        dispatch(setCncTaskData(list))

    }, [])

    useEffect(() => {
        if (cncTaskData.length === 0) return
        cncTaskData.forEach((c, i) => {
            generateChart(`task_process_${i}`, CNCCurrentTaskProcessUseList, getCurrentTaskProcessUseOptions("当前任务进度", c.task_desc[0].taskName, 70))
            generateChart(`cnc_process_${i}`, CNCCurrentTaskProcessUseList, getCurrentTaskProcessUseOptions("CNC任务进度", c.cncName, 30))
        })

    }, [cncTaskData, calendarMode])

    return (
        <Box sx={{
            padding: "0.5rem 1rem 1rem",
            height: "100%",
            boxSizing: "border-box"
        }}>
            <Box sx={{ width: "100%", m: "0.5rem 0rem", display: "flex", alignItems: "center" }}>
                <CustomButton
                    tooltipText={"点击刷新"}
                    buttonText={"刷新"}
                    handle={() => {
                        setCalendarMode(!calendarMode)
                    }}
                    variant={"contained"} />
                <CustomKeyValue
                    keyText={"CNC名称"}
                    value={[]}
                    keyWidth={30}
                    type="multi_select"
                    width="18rem"
                    selectOptions={["All", "CNC1", "CNC2", "CNC3"]}
                    sx={{ ml: "1rem" }} />
                <CustomButton
                    tooltipText={"点击切换为时间轴显示任务信息"}
                    buttonText={"切换显示模式"}
                    handle={() => {
                        setCalendarMode(!calendarMode)
                    }}
                    sx={{ ml: "1rem" }}
                    variant={"contained"} />
                {
                    calendarMode ?
                        <>
                            <CustomButton
                                tooltipText={"点击查看前一天任务信息"}
                                buttonText={"前一天"}
                                handle={() => {
                                    setCalendarMode(!calendarMode)
                                }}
                                sx={{ ml: "1rem" }}
                                variant={"contained"} />
                            <CustomButton
                                tooltipText={"点击查看当天任务信息"}
                                buttonText={"当天"}
                                handle={() => {
                                    setCalendarMode(!calendarMode)
                                }}
                                sx={{ ml: "1rem" }}
                                variant={"contained"} />
                            <CustomButton
                                tooltipText={"点击查看后一天任务信息"}
                                buttonText={"后一天"}
                                handle={() => {
                                    setCalendarMode(!calendarMode)
                                }}
                                sx={{ ml: "1rem" }}
                                variant={"contained"} />
                        </>
                        :
                        null
                }

            </Box>
            {
                calendarMode ?
                    <Calendar cncTaskData={cncTaskData} />
                    :
                    <Box sx={{
                        height: "91.2%",
                        display: "flex",
                        justifyContent: "space-between",
                        flexWrap: "wrap"
                    }}>
                        <Box sx={{ width: "49%" }}>
                            {
                                cncTaskData.map((c, i) => {
                                    if (i % 2 !== 0) return null
                                    return (
                                        <Box key={i} sx={{ width: "100%", mt: "0.5rem" }}>
                                            <Accordion sx={{ width: "100%" }}>
                                                <AccordionSummary expandIcon={<ExpandMoreIcon />} >
                                                    <Grid sx={{ width: "100%", fontSize: "0.95rem", fontWeight: "bold" }} container>
                                                        <Grid size={3} sx={{ height: "1rem", lineHeight: "1rem" }}>{c.cncName}</Grid>
                                                        <Grid size={6} sx={{ height: "1rem", lineHeight: "1rem" }}>{`当前任务: ${c.task_desc[0].taskName}`}</Grid>
                                                        <Grid size={3} sx={{ height: "1rem", lineHeight: "1rem" }}>{c.task_desc[0].emistate_time}</Grid>
                                                    </Grid>
                                                </AccordionSummary>
                                                <AccordionDetails >
                                                    <Divider sx={{ mb: "1rem" }} />
                                                    <Box sx={{ display: "flex" }}>
                                                        <Box sx={{ fontSize: "0.85rem", width: "45%", maxHeight: "15rem", overflow: "auto", scrollbarWidth: "none", p: '0rem 0.5rem 0.5rem', boxSizing: "border-box" }}>
                                                            {
                                                                c.task_desc.map((d, _i) => {
                                                                    return (
                                                                        <Accordion sx={{ mt: _i === 0 ? "0rem" : "0.5rem", width: "100%" }}>
                                                                            <AccordionSummary>
                                                                                <Box sx={{ width: "100%", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                                                                    <Box>{`${d.taskName} - ${d.emistate_time}`}</Box>
                                                                                    <CustomState text={"pending"} fontSize="0.6rem" width="2.5rem" state={CustomStateEnum.idle} />
                                                                                </Box>
                                                                            </AccordionSummary>
                                                                            <AccordionDetails sx={{ p: "0rem 1rem" }}>
                                                                                <Box>
                                                                                    {
                                                                                        d.desc.map((d_, i_) => {
                                                                                            return (
                                                                                                <Box key={i_} sx={{ p: "0.5rem 0rem", display: "flex", alignItems: "center" }}>
                                                                                                    <Box>{`${d_.order_id} - ${d_.process_id}`}</Box>
                                                                                                </Box>
                                                                                            )
                                                                                        })
                                                                                    }
                                                                                </Box>
                                                                            </AccordionDetails>
                                                                        </Accordion>
                                                                    )

                                                                })
                                                            }
                                                        </Box>
                                                        <Box sx={{ width: "55%", height: "100%", borderLeft: "1px solid #efefef", display: "flex", alignItems: "center", justifyContent: "space-between", ml: "0.5rem" }}>
                                                            <Box id={`task_process_${i}`} sx={{ width: "46%", height: "12rem" }} ></Box>
                                                            <Box id={`cnc_process_${i}`} sx={{ width: "46%", height: "12rem" }} ></Box>
                                                        </Box>
                                                    </Box>
                                                </AccordionDetails>
                                            </Accordion>
                                        </Box>

                                    )
                                })
                            }
                        </Box>
                        <Box sx={{ width: "49%" }}>
                            {
                                cncTaskData.map((c, i) => {
                                    if (i % 2 === 0) return null
                                    return (
                                        <Box key={i} sx={{ width: "100%", mt: "0.5rem" }}>
                                            <Accordion sx={{ width: "100%" }}>
                                                <AccordionSummary expandIcon={<ExpandMoreIcon />} >
                                                    <Grid sx={{ width: "100%", fontSize: "0.95rem", fontWeight: "bold" }} container>
                                                        <Grid size={3} sx={{ height: "1rem", lineHeight: "1rem" }}>{c.cncName}</Grid>
                                                        <Grid size={6} sx={{ height: "1rem", lineHeight: "1rem" }}>{`当前任务: ${c.task_desc[0].taskName}`}</Grid>
                                                        <Grid size={3} sx={{ height: "1rem", lineHeight: "1rem" }}>{c.task_desc[0].emistate_time}</Grid>
                                                    </Grid>
                                                </AccordionSummary>
                                                <AccordionDetails >
                                                    <Divider sx={{ mb: "1rem" }} />
                                                    <Box sx={{ display: "flex" }}>
                                                        <Box sx={{ fontSize: "0.85rem", width: "50%", maxHeight: "15rem", overflow: "auto", scrollbarWidth: "none", p: "0rem 0.5rem 0.5rem" }}>
                                                            {
                                                                c.task_desc.map((d, _i) => {
                                                                    return (
                                                                        <Accordion sx={{ mt: _i === 0 ? "0rem" : "0.5rem", width: "100%" }}>
                                                                            <AccordionSummary>
                                                                                <Box sx={{ width: "100%", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                                                                    <Box>{`${d.taskName} - ${d.emistate_time}`}</Box>
                                                                                    <CustomState text={"pending"} fontSize="0.6rem" width="2.5rem" state={CustomStateEnum.idle} />
                                                                                </Box>
                                                                            </AccordionSummary>
                                                                            <AccordionDetails>
                                                                                <Box>
                                                                                    {
                                                                                        d.desc.map((d_, i_) => {
                                                                                            return (
                                                                                                <Box key={i_} sx={{ p: "0.5rem 0rem", display: "flex", alignItems: "center" }}>
                                                                                                    <Box>{`${d_.order_id} - ${d_.process_id}`}</Box>
                                                                                                </Box>
                                                                                            )
                                                                                        })
                                                                                    }
                                                                                </Box>
                                                                            </AccordionDetails>
                                                                        </Accordion>
                                                                    )
                                                                })
                                                            }
                                                        </Box>
                                                        <Box sx={{ width: "50%", height: "100%", borderLeft: "1px solid #efefef", display: "flex", ml: "0.5rem" }}>
                                                            <Box id={`task_process_${i}`} sx={{ width: "100%", height: "12rem" }} ></Box>
                                                            <Box id={`cnc_process_${i}`} sx={{ width: "100%", height: "12rem" }} ></Box>
                                                        </Box>
                                                    </Box>
                                                </AccordionDetails>
                                            </Accordion>
                                        </Box>

                                    )
                                })
                            }
                        </Box>
                    </Box>
            }


        </Box>
    )
}

export default CncTasks