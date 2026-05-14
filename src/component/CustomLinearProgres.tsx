import { Box, LinearProgress, LinearProgressProps, Typography } from "@mui/material";

export default function CustomLinearProgress(props: LinearProgressProps & { value: number } & { sx?: any }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: "flex-start", ...props.sx }}>
            <Box sx={{ width: '100%', mr: 1 }}>
                <LinearProgress variant="determinate" {...props} />
            </Box>
            <Box sx={{ minWidth: 35 }}>
                <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary' }}
                >{`${Math.round(props.value)}%`}</Typography>
            </Box>
        </Box>
    );
}