import { Box, Card } from "@mui/material";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CustomDateTimepicker {
    title: string;
    keyWidth?: number;
    sx?: any;
    mode?: string;
    titleSize?: string;
    date: Date;
    handleDateChange: (d: Date) => void
}

export default function CustomDateTimePicker(props: CustomDateTimepicker) {
    const [startDate, setStartDate] = useState<Date>(props.date)

    useEffect(() => {

    }, [])
    return (
        <Card sx={{ display: "flex", alignItems: "center", background: "#efefef", fontSize: "0.85rem", height: "2.2rem", width: "17rem", ...props.sx }}>
            <Box sx={{
                width: `${props.keyWidth || 40}%`,
                padding: "0rem 1rem",
                backgroundColor: "#04346C",
                color: "white",
                height: "100%",
                lineHeight: "2.2rem",
                fontSize: props.titleSize
            }}>{props.title}</Box>
            <DatePicker
                className="kv"
                selected={startDate}
                onChange={(date) => {
                    setStartDate(date || new Date())
                    if (date === null) return
                    props.handleDateChange(date)
                }}
                showTimeSelect={props.mode !== "ymd"}
                timeFormat="HH:mm:ss"
                timeIntervals={1}
                dateFormat={props.mode === "ymd" ? "yyyy-MM-dd" : "yyyy-MM-dd HH:mm:ss"} />
        </Card>
    )
}