import { Alert, Snackbar } from "@mui/material";
import React from "react";
import Fade from '@mui/material/Fade';
import { useAppDispatch, useAppSelector } from "../utils/hooks";
import { setOpenSnackbar } from "../features";

export default function CustomSnackBar() {
    const dispatch = useAppDispatch()
    const [transition, setTransition] = React.useState<any>(Fade);
    const openSnackBar = useAppSelector(state => state.mainSlice.openSnackBar)
    const snackBarMessage = useAppSelector(state => state.mainSlice.message)
    const snackBarType = useAppSelector(state => state.mainSlice.type)
    const type = useAppSelector(state => state.mainSlice.type)

    const handleClose = () => {
        dispatch(setOpenSnackbar({ open: false, message: snackBarMessage, type: snackBarType }))
    };

    return (
        <Snackbar
            open={openSnackBar}
            onClose={handleClose}
            slots={transition}
            key={transition.name}
            autoHideDuration={5000}>
            <Alert
                onClose={handleClose}
                severity={type as any}
                variant="filled"
                sx={{ width: '100%' }}
            >
                {typeof snackBarMessage === 'string' ? snackBarMessage : JSON.stringify(snackBarMessage)}
            </Alert>
        </Snackbar>
    )
}