import { Box, Tooltip } from "@mui/material"
import VisibilityIcon from '@mui/icons-material/Visibility';
import { CustomCellProps } from "./CustomTables";

export default function CustomTableCellWithEye (props: CustomCellProps) {
    return (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Tooltip title={props.text} placement="top">
                <Box>{props.text}</Box>
            </Tooltip>
            <VisibilityIcon sx={{ fontSize: "1rem", ml: "0.7rem" }} onClick={() => {
                props.fn(props.index)
            }} />
        </Box>
    )
}