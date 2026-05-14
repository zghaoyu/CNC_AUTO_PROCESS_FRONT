
import { useEffect, useMemo } from "react";
import {
    useLocation,
    useRoutes,
    Location,
    useNavigate,
    NavigateFunction,
} from "react-router-dom";
import { jwtDecode } from 'jwt-decode';
import { useAppDispatch } from "./hooks";
import { setUserInfo } from "../features";
// import checkUserRole from "./checkUserRole";
// import { useAppSelector } from "src/app/hook";

interface RouteObject {
    caseSensitive?: boolean;
    children?: RouteObject[];
    element?: React.ReactNode;
    index?: boolean;
    path?: string;
    auth?: boolean;
}

//递归查询对应的路由
export function searchroutedetail(
    path: string,
    routes: RouteObject[],
    father?: string
): RouteObject | undefined {
    for (let item of routes) {
        if (!item.path) continue
        if (father) {
            if (`${father}/${item.path}` == path) {
                return item
            }
        }

        if (item.children) {
            let res = searchroutedetail(path, item.children, `/${item.path}`);
            if (res) return res
        }
    }
}

function getPermisson(permissions: string[], route: string): boolean {
    let value = false

    permissions.forEach(p => {
        if (p === 'cnc_program' && route === '/programs') value = true
        if (p === 'production_order' && route === '/unschedule') value = true
        if (p === 'combination_list' && route === '/schedule') value = true
        if (p === 'cncinfo' && route === '/cnc_info') value = true
        if (p === 'model' && route === '/model') value = true
        if (p === 'zone' && route === '/zone') value = true
        if (p === 'user' && route === '/personnels') value = true
        if (p === 'cnc_tools' && route === '/tools') value = true
        if (p === 'cnc_tool_libs' && route === '/toolLibs') value = true
        if (p === 'material' && route === '/material') value = true
        if (p === 'fixture' && route === '/fixtures') value = true
        if (p === 'material' && route === '/pallet_queue') value = true
        if (p === 'assemblyinfo' && route === '/assembly_page') value = true
        // if (p === 'cnc_program' && route === '/tasks') value = true
    })

    return value
}

//全局路由守卫
function guard(
    location: Location,
    navigate: NavigateFunction,
    routes: RouteObject[]
) {
    const { pathname } = location;
    if (pathname !== '/') {
        const userInfoStr = sessionStorage.getItem('user')
        if (userInfoStr === null) return

        const userInfo = JSON.parse(userInfoStr)

        let permission_allow = getPermisson(Object.keys(userInfo.permissions), pathname)
        if (!permission_allow) {
            if (pathname !== '/login') navigate(-1)
            return false
        }
    }

    //找到对应的路由信息
    const routedetail = searchroutedetail(pathname, routes);

    //没有找到路由，跳转404
    if (!routedetail) {
        // navigate("/404");
        return false;
    }

    //验证用户角色权限
    // const user = checkUserRole()

    // 获取登录时间，超时则返回登录页面重新登录
    // const expires = Date.parse(new Date(user.expires).toString())

    // if (Date.now() > expires) {
    //     navigate('/login')
    // }

    //没有赋予权限则无法进入该页面
    // if (user?.role != "Developer" && !enableUR && routedetail.path == 'workstation') {
    //     // navigate(-1);
    //         return false;
    // }

    const token = sessionStorage.getItem("token");
    if (!token) {
        // navigate(-1);
        return false;
    } else {
        const userInfo = jwtDecode(token)
    }
    return true;
}

const RouterGurad = (routes: any[]) => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        //没有登录则前往登录页面
        const token = sessionStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }
    }, [])

    useEffect(() => {
        guard(location, navigate, routes);
    }, [location, navigate, routes]);

    const Route = useRoutes(routes);
    console.log('路由守卫生效', Route)
    return Route;
};


export default RouterGurad