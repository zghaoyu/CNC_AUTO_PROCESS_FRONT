import { Box, styled } from "@mui/material"
import { stateTheme, StateTheme } from "../theme"

export enum CustomStateEnum {
    error = "Error",
    idle = "Idle",
    running = "Running",
    abort = "Abort"
}

interface CustomStateProps {
    text: string
    state: CustomStateEnum
    fontSize?: string
    width?: string
    height?: any
}

interface stateBoxProps {
    bgColor?: string
    textColor: string
    textSize?: string
    textWidth?: string
    height?: any
}

const BgBox = styled(Box, {
    shouldForwardProp: (prop: string) => prop !== "textColor" && prop != "bgColor" && prop != "textSize" && prop != "textWidth" && prop != "height"
})<stateBoxProps>(({ bgColor, textColor, textSize, textWidth, height }) => ({
    height: height,
    lineHeight:height,
    backgroundColor: bgColor,
    padding: "0.35rem 0.5rem",
    borderRadius: "0.35rem",
    border: `0.1rem solid ${textColor}`,
    width: textWidth || "3rem",
    textAlign: "center",
    fontSize: textSize
}))

const TestBox = styled(Box, {
    shouldForwardProp: (prop: string) => prop !== "textColor" && prop != "bgColor" && prop != "textSize" && prop != "textWidth"
})<stateBoxProps>(({ textColor, textSize }) => ({
    fontSize: textSize || "0.8rem",
    color: textColor,
}))

function CustomState(props: CustomStateProps) {
    const bgColor = () => {
        switch (props.state) {
            case CustomStateEnum.running:
                return stateTheme.state.success.bg
            case CustomStateEnum.idle:
                return stateTheme.state.idle.bg
            case CustomStateEnum.error:
                return stateTheme.state.error.bg
            case CustomStateEnum.abort:
                return stateTheme.state.abort.bg
            default:
                return ""
        }
    }

    const textColor = () => {
        switch (props.state) {
            case CustomStateEnum.running:
                return stateTheme.state.success.text
            case CustomStateEnum.idle:
                return stateTheme.state.idle.text
            case CustomStateEnum.error:
                return stateTheme.state.error.text
            case CustomStateEnum.abort:
                return stateTheme.state.abort.text
            default:
                return ""
        }
    }

    return (
        <BgBox height={props.height} bgColor={bgColor()} textColor={textColor()} textWidth={props.width} >
            <TestBox textColor={textColor()} textSize={props.fontSize}>{props.text}</TestBox>
        </BgBox>
    )
}

export default CustomState