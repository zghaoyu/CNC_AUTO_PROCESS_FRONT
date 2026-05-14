import { PieChart } from "echarts/charts";
import { LegendComponent, TitleComponent, TooltipComponent } from "echarts/components";
import { LabelLayout } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";
import moment from "moment";
import { momentLocalizer } from "react-big-calendar";

export const localizer = momentLocalizer(moment);

export interface CustomViewProps {
  date: Date;
  events: any[];
  getNow: () => Date;
  length?: number;
  localizer: any;
  onNavigate: (action: string, newDate?: Date) => void;
  onSelectEvent: (event: any) => void;
  onSelectSlot: (slotInfo: any) => void;
  onView: (view: string) => void;
  view: string;
  children?: React.ReactNode
}

export const CNCCurrentTaskProcessUseList = [
    TitleComponent,
    TooltipComponent,
    LegendComponent,
    PieChart,
    CanvasRenderer,
    LabelLayout
  ]