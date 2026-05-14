import { Button, CircularProgress, Tooltip } from "@mui/material";
import { useAppSelector } from "../utils/hooks";

interface CustonProps {
    tooltipText: string,
    tooltipDirection?: any,
    buttonText: string,
    handle: () => void,
    sx?: {}
    variant?: any,
    color?: any
    size?: any
    disabled?: boolean,
    showLoading?: boolean
}

function CustomButton(props: CustonProps) {
    const loading = useAppSelector(state => state.mainSlice.loading)
    return (
        <Tooltip title={props.tooltipText} placement={props.tooltipDirection || "top"} >
            <Button
                sx={{ textTransform: "none", height: "2.2rem", ...props.sx }}
                onClick={props.handle}
                variant={props.variant}
                color={props.color}
                size={props.size || "medium"}
                disabled={props.disabled}
            >
                {props.showLoading ? loading ? <CircularProgress sx={{ color: "white" }} size={20} /> : props.buttonText : props.buttonText}
            </Button>
        </Tooltip>
    )
}

export default CustomButton