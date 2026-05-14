import { Box, Button, Popover, Typography } from "@mui/material"
import { styled } from "@mui/material/styles"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppSelector } from "../../utils/hooks";

const HeadBarConatiner = styled(Box)(({ theme }) => ({
    width: "100%",
    height: "6.3%",
    minHeight: "4.15rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0rem 2rem 0rem 1rem",
    background: theme.palette.secondary.light,
    '@media (max-width:600px)': {
        width: "100%"
    }
}))

function HeadBar() {
    const location = useLocation()
    const navigate = useNavigate()
    const [openPopover, setOpenPopover] = useState<boolean>(false);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const userInfo = useAppSelector(state => state.mainSlice.userInfo)

    const user = useMemo(() => {
        return userInfo as any
    }, [userInfo])

    const handleClick = () => {
        setOpenPopover(true);
        const Ele = document.getElementById("avator")
        setAnchorEl(Ele)
    };

    const handleClose = () => {
        setOpenPopover(false);
        setAnchorEl(null)
    };

    const getPageHeadText = () => {
        let text = ""
        let text_desc = ""

        switch (location.pathname) {
            case "/schedule":
                text = "订单组合"
                text_desc = '查询开始日期至查询结束日期是指：符合该"排产时间"时间段内的已录入订单信息。'
                break;
            case "/unschedule":
                text = "订单录入"
                text_desc = '查询开始时间至查询结束时间是指：符合该"任务开始时间"时间段内的订单组合信息。'
                break;
            case "/order_combination":
                text = "订单组合"
                text_desc = '订单组合页面功能描述信息。'
                break;
            case "/material":
                text = "材料绑定"
                text_desc = '材料绑定页面功能描述信息。'
                break;
            case "/pallet_queue":
                text = "夹具装盘"
                text_desc = "夹具装盘页面功能描述信息。"
                break;
            case "/CNC":
                text = "CNC信息"
                text_desc = "CNC信息页面功能描述信息。"
                break;
            case "/programs":
                text = "CNC程序"
                text_desc = "CNC程序页面功能描述信息。"
                break;
            case "/tasks":
                text = "CNC任务"
                text_desc = "CNC任务页面功能描述信息。"
                break;
            case "/tools":
                text = "刀具录入"
                text_desc = "刀具录入页面功能描述信息。"
                break;
            case "/toolLibs":
                text = "刀库配置"
                text_desc = "刀库配置页面功能描述信息。"
                break;
            case "/fixtures":
                text = "夹具配置"
                text_desc = "夹具配置页面功能描述信息。"
                break;
            case "/flights":
                text = "班次配置"
                text_desc = "班次配置页面功能描述信息。"
                break;
            case "/personnels":
                text = "人员配置"
                text_desc = "人员配置页面功能描述信息。"
                break;
            case "/pallets":
                text = "托盘配置"
                text_desc = "托盘配置页面功能描述信息。"
                break;
            case "/terminal":
                text = "终端配置"
                text_desc = "终端配置页面功能描述信息。"
                break;
            case "/cnc_info":
                text = "CNC信息"
                text_desc = "CNC信息页面功能描述信息。"
                break;
            case "/zone":
                text = "区域配置"
                text_desc = "区域配置页面功能描述信息。"
                break;
            case "/model":
                text = "型号配置"
                text_desc = "型号配置页面功能描述信息。"
                break;
            case "/palletSetup":
                text = "托盘配置"
                text_desc = "托盘配置页面功能描述信息。"
                break;
            case "/location":
                text = "托盘位置"
                text_desc = "托盘位置页面功能描述信息。"
                break;
            case "/toolRule":
                text = "条件配置"
                text_desc = "条件配置页面功能描述信息。"
                break;
        }
        return (
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "space-between" }}>
                <Box sx={{ fontSize: "1.5rem", fontWeight: "bold" }}>{text}</Box>
                <Box sx={{ fontSize: "0.75rem", color: "gray", mt: "0.25rem" }}>{text_desc}</Box>
            </Box>
        )
    }

    return (
        <HeadBarConatiner>
            <Box>
                {getPageHeadText()}
            </Box>
            <Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box sx={{ mr: "1rem" }}>{user ? user.username || '' :''}</Box>
                    <AccountCircleIcon id="avator" sx={{ fontSize: "2rem" }} onClick={handleClick} />
                </Box>
                <Popover
                    open={openPopover}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }} >
                    <Box sx={{ fontSize: "0.85rem", p: "0rem 1rem", textAlign: "center" }} >
                        <Typography sx={{ m: "1rem 0rem" }}>
                            用户名： {user ? user.username || '' :''}
                        </Typography>
                        <Button
                            variant="contained"
                            size="small"
                            sx={{ textAlign: "center", textTransform: "none", mb: "1rem" }}
                            onClick={() => {
                                sessionStorage.setItem('token', '')
                                navigate('/login')
                            }}>
                            Log out
                        </Button>
                    </Box>
                </Popover>
            </Box>
        </HeadBarConatiner>
    )
}

export default HeadBar