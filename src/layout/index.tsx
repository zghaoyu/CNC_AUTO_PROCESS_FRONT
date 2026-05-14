
import { Box, Button } from "@mui/material"
import { styled } from "@mui/material/styles"

import SideBar from "./sideBar"
import HeadBar from "./headBar"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../utils/hooks"
import { useEffect, useState } from "react"
import { setUserInfo } from "../features"
import { jwtDecode } from "jwt-decode"
import { setPage } from "../features/systemSetup"
import { setCncPage } from "../features/cncInfo"
import { setOrderPage } from "../features/order"
import { setProgramPage } from "../features/cncProgram"
import { baseUrl } from "../api"
import { setFixtureInfo } from "../features/palletQueue"

interface HeadBarAndContentContainer_ {
    togolesidebar?: boolean
    user?: boolean
    side?: boolean
}

const MainComponent = styled(Box)(({ theme }) => ({
    height: "100%",
    display: "flex",
    flexWrap: "wrap"
}))

const HeadBarAndContentContainer = styled(Box, {
    shouldForwardProp: (props: string) => props !== "togolesidebar" && props !== "user" && props !== "side",
})<HeadBarAndContentContainer_>(({ theme, togolesidebar, user, side }) => ({
    width: side ? '100%' : user ? "100%" : togolesidebar ? "95%" : "85%",
    height: "100%",
    minHeight: "60rem",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "flex-start"
}))

const ContentComponent = styled(Box)(({ theme }) => ({
    width: "100%",
    height: "93.1%",
    overflow: "auto",
    scrollbarWidth: "none",
    backgroundColor: "rgb(242, 245, 249)"
}))

function MainPage() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const location = useLocation()

    const [sseConnect, setSseConnect] = useState(false)

    const togolesidebar = useAppSelector(state => state.mainSlice.togoleBar)
    const user = sessionStorage.getItem("user")
    const [models, setModels] = useState<any[]>([])
    const [selectedId, setSelecedtId] = useState<string>("材料录入")
    const [selectId, setSlectId] = useState('')

    const getSingleModel = (sideList: any[], name: string, sort: number) => {
        const systemSetup_model = sideList.find(s => s.name === name)
        if (systemSetup_model) return
        sideList.push({ name: name, sort: sort })
    }

    const getMutilModel = (sideList: any[], father: string, children: string, sort: number, c_sort: number) => {
        const systemSetup_model = sideList.find(s => s.name === father)
        if (!systemSetup_model) {
            sideList.push({ name: father, children: [{ name: children, sort: c_sort }], fold: false, sort: sort })
        } else {
            const systemSetup_model_ = { ...systemSetup_model }
            const existed = systemSetup_model_.children.find((s: any) => s.name === children)
            if (existed) return
            systemSetup_model_.children.push({ name: children, sort: c_sort })
            systemSetup_model_.children.sort((a: any, b: any) => a.sort - b.sort)
            sideList = sideList.filter(s => s.name !== father)
            sideList.push(systemSetup_model_)
        }
    }

    const getModes = (user: any) => {
        let sideList: any[] = []
        const list = Object.keys(user.permissions)
        list.forEach((p: any) => {
            if (p === "cnc_program") getSingleModel(sideList, "CNC程序", 3)
            if (p === "material") getSingleModel(sideList, "材料录入", 2)
            if (p === "assemblyqueue") getSingleModel(sideList, "夹具装盘", 5)
            if (p === "assemblyinfo") getSingleModel(sideList, "夹具组装", 6)

            if (p === "production_order") getMutilModel(sideList, "订单管理", '订单录入', 4, 1)
            if (p === "combination_list") getMutilModel(sideList, "订单管理", '订单组合', 4, 2)

            if (p === "cncinfo") getMutilModel(sideList, "系统配置", 'CNC信息', 1, 5)
            if (p === "model") getMutilModel(sideList, "系统配置", '型号配置', 1, 4)
            if (p === "zone") getMutilModel(sideList, "系统配置", '区域配置', 1, 3)
            if (p === "user") getMutilModel(sideList, "系统配置", '人员配置', 1, 8)
            if (p === "cnc_tools") getMutilModel(sideList, "系统配置", '刀具录入', 1, 1)
            if (p === "cnc_tool_libs") getMutilModel(sideList, "系统配置", '刀库配置', 1, 2)
            if (p === "toolparameterconfig") getMutilModel(sideList, "系统配置", '条件配置', 1, 7)
            if (p === "fixture") getMutilModel(sideList, "系统配置", '夹具配置', 1, 6)
        })

        if (sideList.length !== 1) {
            sideList = sideList.filter(s => s.name !== '夹具组装')
        } else {
        }

        return sideList.sort((a, b) => a.sort - b.sort)
    }

    const handleClickSidebarItem = (key: string) => {
        dispatch(setPage(1))
        dispatch(setCncPage(1))
        dispatch(setOrderPage(1))
        dispatch(setProgramPage(1))

        if (key === "材料录入") {
            navigate("/material");
            setSlectId("材料录入")
        } else if (key === "订单录入") {
            navigate("/unschedule");
            setSlectId("订单录入")
        } else if (key === "订单组合") {
            navigate("/schedule");
            setSlectId("订单组合")
        } else if (key === "订单组合") {
            navigate("/order_combination");
            setSlectId("订单组合")
        } else if (key === "夹具装盘") {
            navigate("/pallet_queue");
            setSlectId("夹具装盘")
        } else if (key === "夹具组装") {
            navigate("/assembly_page");
            setSlectId("夹具组装")
        } else if (key === "CNC管理") {

            navigate("/cnc_info");
            setSlectId("CNC管理")

            let models_ = [...models]
            models.forEach((p, i) => {
                if (p.name === "CNC管理") {
                    models_[i].fold = !models_[i].fold
                }
            })

            setModels(models_)
        } else if (key === "CNC信息") {
            navigate("/cnc_info");
            setSlectId("CNC信息")
        } else if (key === "CNC程序") {
            navigate("/programs");
            setSlectId("CNC程序")
        } else if (key === "CNC任务") {
            navigate("/tasks");
            setSlectId("CNC任务")
        } else if (key === "订单管理") {

            navigate("/unschedule");
            setSlectId("订单录入")

            let models_ = [...models]
            models.forEach((p, i) => {
                if (p.name === "订单管理") {
                    models_[i].fold = !models_[i].fold
                }
            })

            setModels(models_)
        } else if (key === "托盘配置") {
            navigate("/palletsInfo");
            setSlectId("托盘信息")

            let models_ = [...models]
            models.forEach((p, i) => {
                if (p.name === "托盘配置") {
                    models_[i].fold = !models_[i].fold
                }
            })

            setModels(models_)
        } else if (key === "托盘信息") {
            navigate("/palletsInfo");
            setSlectId("托盘信息")
        } else if (key === "托盘位置") {
            navigate("/location");
            setSlectId("托盘位置")
        } else if (key === "系统配置") {
            navigate("/tools");
            setSlectId("人员配置")

            let models_ = [...models]
            models.forEach((p, i) => {
                if (p.name === "系统配置") {
                    models_[i].fold = !models_[i].fold
                }
            })

            setModels(models_)
        } else if (key === "人员配置") {
            navigate("/personnels");
            setSlectId("人员配置")
        } else if (key === "班次配置") {
            navigate("/flights");
            setSlectId("班次配置")
        } else if (key === "夹具配置") {
            navigate("/fixtures");
            setSlectId("夹具配置")
        } else if (key === "刀具录入") {
            navigate("/tools");
            setSlectId("刀具录入")
        } else if (key === "刀库配置") {
            navigate("/toolLibs");
            setSlectId("刀库配置")
        } else if (key === "条件配置") {
            navigate("/toolRule");
            setSlectId("条件配置")
        } else if (key === "区域配置") {
            navigate("/zone");
            setSlectId("区域配置")
        } else if (key === "终端配置") {
            navigate("/terminal");
            setSlectId("终端配置")
        } else if (key === "型号配置") {
            navigate("/model");
            setSlectId("型号配置")
        }
    }

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        const refresh = sessionStorage.getItem("refresh");
        const sessionUser = sessionStorage.getItem("user");

        if (!sessionUser) return

        const user = JSON.parse(sessionUser || '');
        if (!token || !refresh) return

        dispatch(setUserInfo(user))

        const sideList = getModes(user)


        if (location.pathname === '/') handleClickSidebarItem(sideList[0].name)

        setModels(sideList)

        let es = new EventSource(`${baseUrl}/sse/material_clamp/`);

        es.onopen = () => {
            console.log('sse open')
            setSseConnect(true)
        }
        es.onerror = (err) => console.error('SSE error', err);
        es.onmessage = (event) => {
            // console.log('sse onmessage', event.data)
            dispatch(setFixtureInfo(JSON.parse(event.data)))
        };

        return () => {
            if (es) es.close()
        }
    }, [])

    return (
        // <SSEProvider>
        <MainComponent sx={{ display: "flex", flexWrap: "wrap" }}>
            {
                (models.length === 1 && (!models[0]?.children || models[0].children.length === 1)) ?
                    null
                    :
                    <SideBar
                        modelsInfo={models}
                        handleClickSidebarItem={handleClickSidebarItem}
                        selectedId={selectedId}
                        setSelecedtId={setSelecedtId} />
            }
            <HeadBarAndContentContainer user={user === "operator10086"} togolesidebar={togolesidebar} side={(models.length === 1 && (!models[0]?.children || models[0].children.length === 1))} >
                <HeadBar />
                <ContentComponent>
                    <Outlet />
                </ContentComponent>
            </HeadBarAndContentContainer>
        </MainComponent>
        // </SSEProvider>

    )
}

export default MainPage