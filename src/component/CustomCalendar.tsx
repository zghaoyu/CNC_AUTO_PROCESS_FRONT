import { Box } from "@mui/material";
import { Calendar, Views, DateLocalizer, View, Formats, Messages, ToolbarProps } from 'react-big-calendar'
import { useState } from "react";
import PropTypes from 'prop-types'
import { format } from 'date-fns';

interface CustomMessage extends Messages {
    custom: any
}

interface CustomViewInfo {
    viewInfo: {},
    messages: any
}

interface CustomCalendarProps {
    localizer: any
    events: any[],
    currentDate: Date,
    backgroundEvents?: any[]
    defaultDate?: Date
    max?: Date
    length?: number
    views?: any[]
    customView?: CustomViewInfo
}

// 定义24小时制的格式配置
const formats: Formats = {
    timeGutterFormat: 'HH:mm',                  // 时间轴列
    eventTimeRangeFormat: ({ start, end }) =>   // 事件卡片
        `${format(start, 'HH:mm')} – ${format(end, 'HH:mm')}`,
    agendaTimeFormat: 'HH:mm',                  // Agenda视图时间
    agendaTimeRangeFormat: ({ start, end }) =>
        `${format(start, 'HH:mm')} – ${format(end, 'HH:mm')}`
};

const CustomToolbar = (toolbar: ToolbarProps) => {
    return (
        <div className="rbc-toolbar">
            <span className="rbc-toolbar-label">{toolbar.label}</span>
        </div>
    );
};

function CustomCalendar(props: CustomCalendarProps) {
    const [currentView, setCurrentView] = useState<View>('week');
    const [currentDate, setCurrentDate] = useState<Date>(props.currentDate || new Date("2025-01-01 10:00:00"));
    const views: any = {
        month: true,
        week: true,
        day: true,
        agenda: true,
        ...props.customView?.viewInfo
    }

    const messages: CustomMessage = { ...props.customView?.messages };

    return (
        <Box sx={{ height: "45rem", }}>
            <Calendar
                backgroundEvents={props.backgroundEvents}
                dayLayoutAlgorithm="no-overlap"
                formats={formats}
                defaultDate={props.defaultDate}
                defaultView={Views.DAY}
                events={props.events}
                localizer={props.localizer}
                max={props.max}
                showMultiDayTimes
                step={60}
                date={currentDate}
                length={props.length}
                onNavigate={setCurrentDate}
                view={currentView}
                onView={setCurrentView}
                views={views}
                messages={messages}
            />
        </Box>
    )
}

CustomCalendar.propTypes = {
    localizer: PropTypes.instanceOf(DateLocalizer),
}

export default CustomCalendar