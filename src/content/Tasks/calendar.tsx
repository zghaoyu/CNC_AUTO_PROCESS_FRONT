import { Box, Card, Tooltip } from "@mui/material";
import { dateToStringYMDHMS } from "../../utils/date";
import { CncTask, CncTaskDesc } from "../../features/cnctask";
import { useEffect, useState } from "react";
import CustomDialog from "../../component/CustomDialog";
import { generateChart, getCurrentTaskProcessUseOptions } from "../../utils/echart";
import { LegendComponent, TitleComponent, TooltipComponent } from "echarts/components";
import { PieChart } from "echarts/charts";
import { CanvasRenderer } from "echarts/renderers";
import { LabelLayout } from "echarts/features";
import { CNCCurrentTaskProcessUseList } from "../../utils/calendar";

interface Calendar {
  cncTaskData: CncTask[]
}

interface CalendarTaskDetail {
  showDialog: boolean;
  detail: CncTaskDesc | null
}

interface TaskdetailDialogContentProps {
  taskDetail: CncTaskDesc
}

function TaskdetailDialogContent(props: TaskdetailDialogContentProps) {
  const { desc, ...taskDetailRest } = props.taskDetail

  useEffect(() => {

    generateChart(`task_detail`,
      CNCCurrentTaskProcessUseList,
      getCurrentTaskProcessUseOptions("当前任务进度", props?.taskDetail?.taskName || "", props?.taskDetail?.process ? props?.taskDetail?.process  : 0))

  }, [props.taskDetail])

  return (
    <Box sx={{ width: "30rem", display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
      <Box id="task_detail" sx={{ width: "13rem", height: "13rem" }}></Box>
      <Box sx={{ width: "100%" }}>
        {
          props.taskDetail ?
            Object.keys(props.taskDetail).map((k, i) => {
              const value = taskDetailRest && k !== "desc" ? taskDetailRest[k as keyof typeof taskDetailRest] : null
              return (
                <Box key={i} sx={{ display: "flex", alignItems: "center" }} >
                  {
                    k === "desc" ? null
                      :
                      <Box sx={{
                        width: "30%",
                        textAlign: "center",
                        border: "1px solid #efefef",
                        padding: "0.5rem",
                        borderTop: i === 0 ? "1px solid #efefef" : "none",
                        fontWeight: "bold",
                        fontSize: "0.9rem"
                      }}>{k}</Box>
                  }
                  {
                    k === "desc" ? null
                      :
                      <Box sx={{
                        width: "70%",
                        textAlign: "left",
                        border: "1px solid #efefef",
                        padding: "0.5rem",
                        borderTop: i === 0 ? "1px solid #efefef" : "none",
                        borderLeft: "none",
                        fontSize: "0.9rem"
                      }}>{value}</Box>
                  }
                </Box>
              )
            })
            :
            null
        }
      </Box>
    </Box>
  )
}

export default function Calendar(props: Calendar) {
  const [taskDetail, setTaskDetail] = useState<CalendarTaskDetail>({ showDialog: false, detail: null })

  const timeLine = [
    { text: "00:00" },
    { text: "01:00" },
    { text: "02:00" },
    { text: "03:00" },
    { text: "04:00" },
    { text: "05:00" },
    { text: "06:00" },
    { text: "07:00" },
    { text: "08:00" },
    { text: "09:00" },
    { text: "10:00" },
    { text: "11:00" },
    { text: "12:00" },
    { text: "13:00" },
    { text: "14:00" },
    { text: "15:00" },
    { text: "16:00" },
    { text: "17:00" },
    { text: "18:00" },
    { text: "19:00" },
    { text: "20:00" },
    { text: "21:00" },
    { text: "22:00" },
    { text: "23:00" },
    { text: "24:00" },
  ]

  const timeData = props.cncTaskData

  const getLength = (start: string, end: string) => {
    const s_d = Date.parse(start)
    const e_d = Date.parse(end)
    const time_stamp = e_d - s_d
    return time_stamp / 1000 / 60
  }

  const getStartPosition = (start: string) => {
    const s = start.split(" ")[1]
    const d = dateToStringYMDHMS(new Date()).split(" ")[0]
    const time_line_start = d.concat(" ").concat(timeLine[0].text.concat(":00"))
    const start_time = d.concat(" ").concat(s)
    const l = getLength(time_line_start, start_time)
    return l
  }

  const handleClickTask = (data: CncTaskDesc) => {
    setTaskDetail({
      showDialog: !taskDetail?.showDialog,
      detail: data
    })
  }

  return (
    <Card sx={{ padding: "0.5rem 1rem", width: "100%", mt: "1rem", height: "91.2%" }}>
      <Box sx={{ display: "flex", height: "98%" }}>
        <Box sx={{ width: "7%", overflow: "auto", scrollbarWidth: "none" }}>
          <Box sx={{ width: "5rem", height: "2rem", lineHeight: "2rem", textAlign: "center" }}>CNC名称</Box>
          {
            timeData.map((data, index) => {
              return (
                <Box key={index} sx={{ width: "5rem", height: "2rem", lineHeight: "2rem", margin: "0.5rem 0rem", textAlign: "center" }}>{data.cncName}</Box>
              )
            })
          }
        </Box>
        <Box sx={{ width: "93%", overflow: "auto" }}>
          <Box sx={{ width: "100%", display: "flex" }}>
            {
              timeLine.map((time, index) => {
                return (
                  <Box
                    key={index}
                    sx={{
                      maxWidth: "5rem",
                      minWidth: "5rem",
                      height: "2rem",
                      lineHeight: "2rem",
                      boxSizing: "border-box",
                      textAlign: "center",
                      display: "flex",
                      alignItems: "center"
                    }}>
                    <Box style={{
                      maxWidth: "5rem",
                      minWidth: "5rem",
                      height: "1.2rem",
                      lineHeight: "1.2rem",
                      borderLeft: index === 0 ? "1px solid black" : "",
                      borderRight: "1px solid black"
                    }}>
                      {time.text}
                    </Box>
                  </Box>
                )
              })
            }
          </Box>
          <Box>
            {
              timeData.map((data, index) => {
                return (
                  <Box
                    key={index}
                    sx={{
                      margin: "0.5rem 0rem",
                      display: "flex",
                      position: "relative",
                      fontSize: "0.9rem",
                      height: "2rem",
                      lineHeight: "2rem",
                      ":hover": {
                        background: "#efefef"
                      }
                    }}>
                    {
                      data.task_desc.map((t, i) => {
                        const length = getLength(t.start, t.end)
                        const left = getStartPosition(t.start)
                        return (
                          <Tooltip key={i} placement="top" title={`${t.taskName} - ${t.start} - ${t.end}`}>
                            <Box sx={{
                              width: `${length * (5 / 60)}rem`,
                              background: "gray",
                              height: "2rem",
                              lineHeight: "2rem",
                              boxSizing: "border-box",
                              position: "absolute",
                              left: `${left * (5 / 60)}rem`
                            }}>
                              <Box
                                sx={{ position: "relative", height: "100%", display: "flex" }}
                                onClick={() => { handleClickTask(t) }} >
                                <Box sx={{ position: "absolute", padding: "0rem 0.5rem", color: "white" }}>{`${t.taskName} - ${t.process }%`}</Box>
                                <Box sx={{ background: "#04346C", width: `${length * (5 / 60) * t.process}rem`, height: "100%" }}></Box>
                                <Box sx={{ background: "gray", width: `${length * (5 / 60) * (1 - t.process)}rem`, height: "100%" }}></Box>
                              </Box>
                            </Box>
                          </Tooltip>
                        )
                      })
                    }
                  </Box>
                )
              })
            }
          </Box>
        </Box>
        <CustomDialog
          dialogTitle={"任务详情"}
          open={taskDetail.showDialog}
          handleClose={() => {
            setTaskDetail((prev) => {
              const prev_ = { ...prev }
              return { ...prev_, showDialog: false }
            })
          }}
          btnInfos={[]}>
          {
            taskDetail.detail ?
              <TaskdetailDialogContent taskDetail={taskDetail.detail} />
              : null
          }
        </CustomDialog>
      </Box>
    </Card>

  )
}