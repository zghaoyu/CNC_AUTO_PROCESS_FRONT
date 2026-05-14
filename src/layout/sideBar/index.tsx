import { Box, Divider, Grid } from "@mui/material"
import { styled } from "@mui/material/styles"
import { useCallback, useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../../utils/hooks"
import { setTogolebar } from "../../features"
import logo from "../../logo.svg"
import RemoveFromQueueIcon from '@mui/icons-material/RemoveFromQueue';
import { useLocation, useNavigate } from "react-router-dom"
import materialIcon from "../../icons/material.svg"
import materialSelectedIcon from "../../icons/material_selected.svg"
import fixtureIcon from "../../icons/fixture.svg"
import fixtureSeletedIcon from "../../icons/fixture_selected.svg"
import productionIcon from "../../icons/production.svg"
import productionSelectedIcon from "../../icons/production_selected.svg"
import palletIcon from "../../icons/pallet.svg"
import palletSelectedIcon from "../../icons/pallet_selected.svg"
import CNCIcon from "../../icons/CNC.svg"
import CNCSelectedIcon from "../../icons/CNC_selected.svg"
import ProgramsIcon from "../../icons/Programs.svg"
import ProgramsSelectedIcon from "../../icons/Programs_selected.svg"
import TaskIcon from "../../icons/tasks.svg"
import TaskSelectedIcon from "../../icons/tasks_selected.svg"
import PalletQueueIcon from "../../icons/pallet_queue.svg"
import PalletQueueSelectedIcon from "../../icons/pallet_queue_selected.svg"
import systemSetupIcon from "../../icons/system_setup.svg"
import systemSetupSelectIcon from "../../icons/system_setup_selected.svg"
import CircleIcon from '@mui/icons-material/Circle';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import ArrowDownIcon from '@mui/icons-material/ArrowDropDown';
import { jwtDecode } from "jwt-decode"
import sto_logo from "../../icons/sto_logo.png"
import { setPage } from "../../features/systemSetup"
import { setCncPage } from "../../features/cncInfo"
import { setOrderPage } from "../../features/order"
import { setProgramPage } from "../../features/cncProgram"

interface WithProps {
    togolesidebar?: boolean
    selectedId?: string
    index?: string
}

interface Model {
    name: string;
    children?: any;
    fold?: boolean;
}
interface SideBarProps {
    modelsInfo: any[];
    handleClickSidebarItem: (key: string) => void;
    selectedId: string;
    setSelecedtId: any;
}

const l = [
    // {
    //     name: "材料录入",
    // },
    // {
    //     name: "订单管理",
    //     children: [
    //         { name: "订单录入" },
    //         { name: "订单组合" }
    //     ],
    //     fold: false
    // },
    // {
    //     name: "夹具装盘"
    // },
    // {
    //     name: "CNC管理",
    //     children: [
    //         { name: "CNC信息" },
    //         { name: "区域配置" },
    //         { name: "终端配置" },
    //         { name: "型号配置" }
    //     ],
    //     fold: false
    // },
    // {
    //     name: "CNC程序"
    // },
    // {
    //     name: "CNC任务"
    // },
    // {
    //     name: "托盘配置",
    //     children: [
    //         { name: "托盘信息" },
    //         { name: "托盘位置" }
    //     ]
    // },
    // {
    //     name: "系统配置",
    //     children: [
    //         { name: "人员配置" },
    //         { name: "班次配置" },
    //         { name: "夹具配置" },
    //         { name: "刀具录入" }
    //     ],
    //     fold: false
    // }
]

const SidebarContainer = styled(Box, {
    shouldForwardProp: (props: string) => props !== "togolesidebar" && props !== "hidden"
})<WithProps>(({ theme, togolesidebar, hidden }) => ({
    width: hidden ? '0%' : togolesidebar ? "5%" : "15%",
    height: "100%",
    minHeight: "60rem",
    background: "rgb(17, 25, 42)",
    color: "white",
    '@media (max-width:600px)': {
        width: "0%"
    }
}))

const MainTitle = styled(Box)(() => ({
    fontSize: "1.5rem",
    fontWeight: "bold",
    padding: "1rem",
    userSelect: "none",
    display: "flex",
    alignItems: "center"
}))

const CustomDivider = styled(Divider)(({ theme }) => ({
    backgroundColor: "rgb(41, 48, 64)",
    margin: "0rem 1rem"
}))

const HoverItem = styled(Grid, {
    shouldForwardProp: (prop) => prop !== "selectedId"
})<WithProps>(({ theme, selectedId, index }) => ({
    padding: "0.8rem",
    textAlign: "center",
    borderRadius: "0.5rem",
    background: index?.indexOf(selectedId as string) !== -1 ? "rgba(255, 255, 255, 0.06)" : "",
    userSelect: "none",
    margin: "0.1rem",
    color: index?.indexOf(selectedId as string) !== -1 ? "white" : "rgb(184, 186, 192)",
    ":hover": {
        backgroundColor: "rgba(255, 255, 255, 0.06)"
    }
}))

const CustomSideText1 = styled(Box, {
    shouldForwardProp: (prop) => prop !== "fontSize"
})(({ fontSize }) => ({
    fontSize: fontSize as string,
    '@media (max-width:800px)': {
        display: 'none'
    }
}))

const CustomSideText2 = styled(Box)(() => ({
    fontSize: "0.9rem",
    '@media (max-width:800px)': {
        display: 'block'
    },
    '@media (min-width:800px)': {
        display: 'none'
    }
}))

function SideBar(props: SideBarProps) {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const location = useLocation()

    const togolesidebar = useAppSelector(state => state.mainSlice.togoleBar)
    const [models, setModels] = useState<Model[]>(props.modelsInfo)

    const togoleSideBarHandle = () => {
        dispatch(setTogolebar(!togolesidebar))
    }

    const getIconSrc = (t: string) => {
        switch (t) {
            case "材料录入":
                return materialIcon
            case "订单管理":
                return productionIcon
            case "夹具装盘":
                return PalletQueueIcon
            case "CNC管理":
                return CNCIcon
            case "CNC程序":
                return ProgramsIcon
            case "CNC任务":
                return TaskIcon
            case "系统配置":
                return systemSetupIcon
            case "托盘配置":
                return palletIcon
        }
    }

    const getSelectedIconSrc = (t: string) => {
        switch (t) {
            case "材料录入":
                return materialSelectedIcon
            case "订单管理":
                return productionSelectedIcon
            case "夹具装盘":
                return PalletQueueSelectedIcon
            case "CNC管理":
                return CNCSelectedIcon
            case "CNC程序":
                return ProgramsSelectedIcon
            case "CNC任务":
                return TaskSelectedIcon
            case "系统配置":
                return systemSetupSelectIcon
            case "托盘配置":
                return palletSelectedIcon
        }
    }

    const getHoverItemIndex = (item: Model) => {
        let index = ''
        item.children.forEach(((c: any) => {
            index += c.name
        }))

        return index
    }

    useEffect(() => {
        let id: number | null = null
        switch (location.pathname) {
            case "/fixture":
                props.setSelecedtId("夹具绑定")
                break;
            case "/unschedule":
                props.setSelecedtId("订单录入")
                break;
            case "/order_combination":
                props.setSelecedtId("订单组合")
                break;
            case "/schedule":
                props.setSelecedtId("订单组合")
                break;
            case "/pallet_queue":
                props.setSelecedtId("夹具装盘")
                break;
            case "/assembly_page":
                props.setSelecedtId("夹具组装")
                break;
            case "/cnc_info":
                props.setSelecedtId("CNC信息")
                break;
            case "/programs":
                props.setSelecedtId("CNC程序")
                break;
            case "/tasks":
                props.setSelecedtId("CNC任务")
                break;
            case "/fixtures":
                props.setSelecedtId("夹具配置")
                break;
            case "/flights":
                props.setSelecedtId("班次配置")
                break;
            case "/palletsInfo":
                props.setSelecedtId("托盘信息")
                break;
            case "/location":
                props.setSelecedtId("托盘位置")
                break;
            case "/personnels":
                props.setSelecedtId("人员配置")
                break;
            case "/tools":
                props.setSelecedtId("刀具录入")
                break;
            case "/toolLibs":
                props.setSelecedtId("刀库配置")
                break;
            case "/toolRule":
                props.setSelecedtId("条件配置")
                break;
            case "/zone":
                props.setSelecedtId("区域配置")
                break;
            case "/terminal":
                props.setSelecedtId("终端配置")
                break;
            case "/model":
                props.setSelecedtId("型号配置")
                break;
            case "/material":
                props.setSelecedtId("材料录入")
                break;

        }
    }, [location])

    useEffect(() => {
        if (props.modelsInfo.length === 0) return

        // if (location.pathname === '/') props.handleClickSidebarItem(props.modelsInfo[0].name)
        setModels(props.modelsInfo)
    }, [props.modelsInfo])

    return (
        <SidebarContainer togolesidebar={togolesidebar} hidden={(props.modelsInfo.length <= 1 && (!props.modelsInfo[0]?.children || props.modelsInfo[0].children.length <= 1))} >
            <MainTitle onClick={togoleSideBarHandle} >
                <img src={sto_logo} style={{ width: "2.5rem" }}></img>
                {
                    togolesidebar ? null : <CustomSideText1 fontSize={'1.5rem'}>CNC自动加工系统</CustomSideText1>
                }
            </MainTitle>
            <CustomDivider />
            <Box sx={{ padding: "1rem", maxHeight: "85%", overflow: "auto", scrollbarWidth: "none" }}>
                {
                    models.map((item, index) => {
                        return (
                            <Box key={index}>
                                <HoverItem
                                    container
                                    key={index}
                                    id={item.name}
                                    selectedId={props.selectedId}
                                    index={item.children ? getHoverItemIndex(item) : item.name}
                                    onClick={() => { props.handleClickSidebarItem(item.name) }} >
                                    <Grid size={3} >
                                        <img width={"20px"} height={"20px"} src={props.selectedId == item.name ? getSelectedIconSrc(item.name) : getIconSrc(item.name)}></img>
                                    </Grid>
                                    <Grid size={8}>
                                        {
                                            !togolesidebar ?
                                                <CustomSideText1 id={item.name} fontSize={'0.9rem'} >
                                                    {item.name}
                                                </CustomSideText1>
                                                : null
                                        }
                                    </Grid>
                                    <Grid size={1}>
                                        {
                                            item.children ?
                                                item.fold ? <ArrowRightIcon /> : <ArrowDownIcon />
                                                : null
                                        }
                                    </Grid>
                                </HoverItem>
                                {
                                    item.children && !item.fold ?
                                        item.children.map((c: any, i: number) => {
                                            return (
                                                <HoverItem
                                                    container
                                                    key={index + i}
                                                    id={c.name}
                                                    selectedId={props.selectedId}
                                                    index={c.name}
                                                    onClick={() => { props.handleClickSidebarItem(c.name) }} >
                                                    <Grid size={3}>
                                                        
                                                    </Grid>
                                                    <Grid size={8}>
                                                        <CustomSideText1 fontSize={'0.8rem'}>
                                                            {c.name}
                                                        </CustomSideText1>
                                                        <CustomSideText2>
                                                            --
                                                        </CustomSideText2>
                                                    </Grid>
                                                    <Grid size={1}></Grid>
                                                </HoverItem>
                                            )
                                        })
                                        :
                                        null
                                }
                            </Box>
                        )

                    })
                }
            </Box>
        </SidebarContainer>
    )
}

export default SideBar