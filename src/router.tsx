import { createBrowserRouter, RouteObject } from "react-router-dom"
import { lazy } from "react"
// import Personnels from "./content/SystemSetup/personnels"

const Page = lazy(() => import("./layout/index"))
const AssemblyMaterial = lazy(() => import("./content/AssemblyMaterial"))
const Pallet = lazy(() => import("./content/Pallet"))
const PalletSetup = lazy(() => import("./content/PalletQueue"))
const PalletQueue = lazy(() => import("./content/PalletQueue/queue"))
const Material = lazy(() => import("./content/Material"))
const ScheduleProduction = lazy(() => import("./content/Production/schedule"))
// const OrderCombination = lazy(() => import("./content/Production/orderCombination"))
const UnscheduleProduction = lazy(() => import("./content/Production/unschdule"))
const Programs = lazy(() => import("./content/Programs"))
const Tasks = lazy(() => import("./content/Tasks"))
const Login = lazy(() => import("./login"))
const Fixtures = lazy(() => import("./content/SystemSetup/fixtures"))
const Flights = lazy(() => import("./content/SystemSetup/flights"))
const PalletsInfos = lazy(() => import("./content/PalletSetup/palletInfos"))
const PalletsLocation = lazy(() => import("./content/PalletSetup/palletsLocation"))
const Personnels = lazy(() => import("./content/SystemSetup/personnels"))
const Tools = lazy(() => import("./content/SystemSetup/tools"))
const CNCInfo = lazy(() => import("./content/CNC/cncInfo"))
const Model = lazy(() => import("./content/CNC/model"))
const Terminal = lazy(() => import("./content/CNC/terminal"))
const Zone = lazy(() => import("./content/CNC/zone"))
const ToolLib = lazy(() => import("./content/SystemSetup/toolLibs"))
const ToolRule = lazy(() => import("./content/SystemSetup/rlues"))

const user = sessionStorage.getItem("user")

const router: RouteObject[] = [
    {
        path: "/",
        element: <Page />,
        children: [
            {
                path: "assemblyMaterial",
                element: <AssemblyMaterial />
            },
            {
                path: "pallet",
                element: <Pallet />
            },
            {
                path: "pallet_queue",
                element: <PalletQueue />
            },
            {
                path: "assembly_page",
                element: <PalletSetup />
            },
            {
                path: "material",
                element: <Material />
            },
            {
                path: "unschedule",
                element: <UnscheduleProduction />
            },
            {
                path: "schedule",
                element: <ScheduleProduction />
            },
            {
                path: "cnc_info",
                element: <CNCInfo />
            },
            {
                path: "model",
                element: <Model />
            },
            {
                path: "terminal",
                element: <Terminal />
            },
            {
                path: "zone",
                element: <Zone />
            },
            {
                path: "programs",
                element: <Programs />
            },
            {
                path: "tasks",
                element: <Tasks />
            },
            {
                path: "palletsInfo",
                element: <PalletsInfos />
            },
            {
                path: "location",
                element: <PalletsLocation />
            },
            {
                path: "tools",
                element: <Tools />
            },
            {
                path: "toolLibs",
                element: <ToolLib />
            },
            {
                path: "fixtures",
                element: <Fixtures />
            },
            {
                path: "flights",
                element: <Flights />
            },
            {
                path: "personnels",
                element: <Personnels />
            },
            {
                path: 'toolRule',
                element: <ToolRule />
            }
        ]
    },
    {
        path: "/login",
        element: <Login />
    }
]

export default router