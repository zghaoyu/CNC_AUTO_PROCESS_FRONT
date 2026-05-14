import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, Breakpoint, Divider } from '@mui/material';
import theme from '../theme';

export interface CustomDialogBtnInfo {
  text: any,
  handle: () => void
}

interface CustomDialogProps {
  children: React.ReactNode,
  dialogTitle: string,
  open: boolean,
  handleClose: () => void,
  btnInfos: CustomDialogBtnInfo[],
  maxWidth?: Breakpoint
}

export default function CustomDialog(props: CustomDialogProps) {
  return (
    <React.Fragment>
      <Dialog
        open={props.open}
        onClose={props.handleClose}
        maxWidth={props.maxWidth}
      >
        {
          props.dialogTitle == ""
            ?
            null
            :
            <>
              <Box sx={{ fontWeight: "bold", fontSize: "1.2rem", p: "0.7rem 1rem" }}>
                {props.dialogTitle}
              </Box>
              <Divider sx={{ m: "0rem 1rem" }} />
            </>
        }
        <Box sx={{ p: "0.7rem 1rem" }}>
          {props.children}
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-evenly" }}>
          {
            props.btnInfos.map((info, i) => {
              return (
                // <Box
                //   onClick={info.handle}
                //   sx={{
                //     width: "100%",
                //     textAlign: "center",
                //     padding: "0.8rem 0rem",
                //     // background: info.text === '确认' ? theme.palette.primary.main : '#efefef',
                //     color: info.text === '确认' ? theme.palette.primary.main : 'gray',
                //     borderRight: i === 0 ? "1px solid #dfdfdf" : '',
                //     borderTop: "1px solid #dfdfdf",
                //     userSelect: "none",
                //     fontWeight: "bold"
                //   }}>
                //   {info.text}
                // </Box>
                <Button
                  key={i}
                  onClick={info.handle}
                  sx={{ textTransform: "none", m: "1rem 0rem" }}
                  variant='contained'
                  color='primary'
                  size='medium'
                >{info.text}</Button>
              )
            })
          }
        </Box>
      </Dialog>
    </React.Fragment>
  );
}
