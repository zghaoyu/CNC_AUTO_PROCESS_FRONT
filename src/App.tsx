import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

import { RouterProvider, useNavigate } from "react-router"
import router from "./router"

import { Box, Dialog, ThemeProvider } from "@mui/material"
import theme from './theme';

import { Provider } from "react-redux"
import store from "./store"
import CustomSnackBar from './component/CustomSnackBar';
import RouterGurad from './utils/checkRouter';
import { setStore } from './api';

import "react-datepicker/dist/react-datepicker.css";
import { useAppDispatch, useAppSelector } from './utils/hooks';
import { setOrderIdErrorInfo } from './features';
import { parseDjangoErrorString } from './utils/reqAndRes';

setStore(store)

function ErrorInfoDialog() {
  const [open, setOpen] = useState(false)

  const orderIdErrorInfo: any = useAppSelector(state => state.mainSlice.orderIdErrorInfo)

  const handleClose = () => {
    setOpen(false)
  }

  useEffect(() => {
    if (orderIdErrorInfo === null) return
    setOpen(true)
  }, [orderIdErrorInfo])

  return (
    <Dialog open={open} onClose={handleClose} maxWidth={'lg'}>
      <Box sx={{ fontSize: "1rem" }}>
        {
          orderIdErrorInfo === null ? null : orderIdErrorInfo?.data?.length === 0 ? null :
            <Box sx={{ padding: "0.5rem 1rem", minWidth: "40rem", display: "flex", alignItems: "center" }}>
              <Box sx={{ width: "30%" }}>订单ID</Box>
              <Box sx={{ width: "30%" }}>工序ID</Box>
              <Box sx={{ width: "40%" }}>图纸ID</Box>
            </Box>
        }
        {
          orderIdErrorInfo === null ? null : orderIdErrorInfo?.data?.map((d: any, i: number) => {
            return (
              <Box key={i} sx={{ display: "flex", alignItems: "center", fontSize: "1rem", padding: "0.5rem 1rem", minWidth: "40rem", color: "green" }}>
                <Box sx={{ width: "30%" }}>{d.order_id}</Box>
                <Box sx={{ width: "30%" }}>{d.process_id}</Box>
                <Box sx={{ width: "40%" }}>{d.drawing_id}</Box>
              </Box>
            )
          })
        }
      </Box>
      <Box sx={{ fontSize: "1rem" }}>
        {
          orderIdErrorInfo === null ? null : Object.keys(orderIdErrorInfo?.error).length === 0 ? null :
            <Box sx={{ padding: "1.5rem 1rem 0.5rem", display: "flex", alignItems: "center", minWidth: "40rem" }}>
              <Box sx={{ width: "40%" }}>订单ID</Box>
              <Box sx={{ width: "60%" }}>错误信息</Box>
            </Box>

        }
        {
          orderIdErrorInfo === null ? null : Object.keys(orderIdErrorInfo?.error).map((k, i) => {
            const msg = orderIdErrorInfo?.error[k]
            const data = typeof msg === 'string' ? parseDjangoErrorString(msg) : msg
            return (
              <Box key={i} sx={{ display: "flex", alignItems: "center", padding: "0.5rem 1rem", minWidth: "40rem", color: "red" }}>
                <Box sx={{ width: "40%" }}>{k}</Box>
                {/* <Box sx={{ width: "60%" }}>{data?.non_field_errors ? data.non_field_errors[0] : data.process_id ? data.process_id : data}</Box> */}
                <Box sx={{ width: "60%" }}>{typeof data === 'string' ? msg : Object.keys(data).map(d => data[d]).toString()}</Box>
              </Box>
            )
          })
        }
      </Box>
    </Dialog>
  )
}

function App() {
  const children = RouterGurad(router)

  return (
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        {children}
        <CustomSnackBar />
        <ErrorInfoDialog />
      </Provider>
    </ThemeProvider>
  );
}

export default App;
