import { Box, Card, Divider, Tooltip } from "@mui/material";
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
import { BorderRight } from "@mui/icons-material";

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

  const getKeyText = (key: string) => {
    switch (key) {
      case "taskName":
        return "任务名称"
      case "start":
        return "开始时间"
      case "end":
        return "结束时间"
      case "process":
        return "任务进度"
      case "task_id":
        return "任务ID"
      case "emistate_time":
        return "预估开始时间"
      case "state":
        return "状态"
    }
  }

  useEffect(() => {

    generateChart(`task_detail`,
      CNCCurrentTaskProcessUseList,
      getCurrentTaskProcessUseOptions("当前任务进度", props?.taskDetail?.taskName || "", props?.taskDetail?.process ? props?.taskDetail?.process : 0))

  }, [props.taskDetail])

  return (
    <Box sx={{ width: "30rem", display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
      <Box id="task_detail" sx={{ width: "13rem", height: "13rem" }}></Box>
      <Box sx={{ width: "100%", borderLeft: "1px solid #efefef", borderRight: "1px solid #efefef" }}>
        {
          props.taskDetail ?
            Object.keys(props.taskDetail).map((k, i) => {
              const value = taskDetailRest && k !== "desc" ? taskDetailRest[k as keyof typeof taskDetailRest] : null
              return (
                <Box key={i} sx={{ display: "flex", alignItems: "center", borderTop: i === 0 ? "1px solid #efefef" : "none", borderBottom: "1px solid #efefef" }} >
                  {
                    k === "desc" ? null
                      :
                      <Box sx={{
                        width: "30%",
                        textAlign: "center",
                        padding: "0.5rem",
                        borderRight: "1px solid #efefef",
                        fontWeight: "bold",
                        fontSize: "0.85rem",
                      }}>{getKeyText(k)}</Box>
                  }
                  {
                    k === "desc" ? null
                      :
                      <Box sx={{
                        width: "70%",
                        textAlign: "left",
                        padding: "0.5rem",
                        fontSize: "0.85rem",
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
    { text: "22:00" }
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

  const getBackgroundColor = (state: string) => {
    switch (state) {
      case "running":
        return "#04346C"
      case "pending":
        return "#c1c1c1"
      case "finished":
        return "green"
    }
  }

  return (
    <Card sx={{ padding: "0.5rem 1rem", width: "100%", mt: "1rem", boxSizing: "border-box" }}>
      <Box sx={{ display: "flex", flexWrap: "wrap" }}>
        <Box sx={{ width: "5%", fontSize: "0.85rem" }}>
          <Box sx={{ maxWidth: "5rem", minWidth: "5rem", textAlign: "center", height: "2rem", lineHeight: "2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
            时间
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", scrollbarWidth: "none" }} >
            {
              timeLine.map((line, index) => {
                const isLast = timeLine.length - 1 === index
                return (
                  <Box key={index} sx={{ width: "5rem", textAlign: "center", display: "flex", flexDirection: "column", flexWrap: "wrap", alignItems: "center" }}>
                    <Box sx={{
                      width: "3.5rem",
                      height: "1rem",
                      lineHeight: "1rem",
                      fontSize: "0.7rem",
                      borderTop: index === 0 ? "1px solid #e1e1e1" : "none",
                      borderBottom: "1px solid #e1e1e1",
                      boxSizing: "border-box"
                    }}>{line.text}</Box>
                    {
                      isLast ?
                        null
                        :
                        <Box sx={{
                          width: "3.5rem",
                          height: "1rem",
                          lineHeight: "1rem",
                          fontSize: "0.6rem",
                          borderBottom: isLast ? "none" : "1px solid #e1e1e1",
                          boxSizing: "border-box"
                        }}>-</Box>
                    }
                  </Box>
                )
              })
            }
          </Box>
        </Box>
        <Box sx={{ width: "93%", overflow: "auto", height: "50rem" }}>
          <Box sx={{ paddingRight: "0.25rem", display: "flex", height: "2rem" }}>
            {
              timeData.map((data, index) => {
                return (
                  <Box
                    key={index}
                    sx={{
                      maxWidth: "8rem",
                      minWidth: "8rem",
                      height: "2rem",
                      lineHeight: "2rem",
                      textAlign: "center",
                      display: "flex",
                      alignItems: "center",
                      fontSize: "0.85rem"
                    }}>
                    <Box style={{
                      maxWidth: "8rem",
                      minWidth: "8rem",
                      height: "1.2rem",
                      lineHeight: "1.2rem",
                      borderRight: "1px solid #e1e1e1",
                      boxSizing: "border-box"
                    }}>
                      {data.cncName}
                    </Box>
                  </Box>
                )
              })
            }
          </Box>
          <Box sx={{ position: "relative", width: "100%", height: "45rem" }}>
            {
              timeData.map((data, index) => {
                return (
                  <Box
                    key={index}
                    sx={{
                      width: "8rem",
                      position: "absolute",
                      height: "100%",
                      left: `${8 * index}rem`,
                      ":hover": {
                        background: "#f8f8f8"
                      },
                      borderRight: "1px solid gray",
                      boxSizing: "border-box"
                    }}>
                    {
                      data.task_desc.map((t, i) => {
                        const length = getLength(t.start, t.end)
                        const startPos = getStartPosition(t.start)
                        
                        return (
                          <Tooltip key={i} placement="top" title={`${t.start} 至 ${t.end}`}>
                            <Box sx={{
                              width: `8rem`,
                              height: `${length * 2 / 60}rem`,
                              position: "absolute",
                              top: `${startPos * 2 / 60}rem`,
                              backgroundColor: "#efefef",
                              borderRight: "1px solid gray",
                              boxSizing: "border-box"
                            }}>
                              <Box
                                sx={{ position: "relative", width: "100%", borderBottom: "1px solid gray", borderTop: "1px solid gray" }}
                                onClick={() => { handleClickTask(t) }} >
                                <Box sx={{ position: "absolute", padding: "0.5rem", color: "white", fontSize: "0.8rem" }}>
                                  <Box>{`${data.cncName} - ${t.taskName}`}</Box>
                                  <Box>{`任务进度： ${t.process}%`}</Box>
                                </Box>
                                <Box sx={{ width: "100%", background: getBackgroundColor(t.state), height: `${length * (2 / 60)}rem` }}></Box>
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