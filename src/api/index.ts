import axios, { AxiosInstance, AxiosResponse } from "axios";
import {
  ApiApi,
  ZoneApi,
  ModelApi,
  TerminalApi,
  CncInfoApi,
  UsersApi,
  UsergroupsApi,
  CncprogramApi,
  MaterialApi,
  PermissionsApi,
  ToolsApi,
  ToolLibsApi,
  ProductionOrderApi,
  CombinationListApi,
  FixtureApi,
  FixtureTypeApi,
  ToolParameterConfigApi,
  PalletLocationApi,
  PalletTypeApi,
  AssemblyInfoApi,
  AssemblyQueueApi,
} from "./api"
import { Store } from "@reduxjs/toolkit";

export const baseUrl = sessionStorage.getItem('baseUrl')

const config = {
  isJsonMime: () => false,
  basePath: baseUrl || ''
}

let store: Store | null = null;

export const setStore = (reduxStore: Store) => {
  store = reduxStore;
};

export default class Api {
  axiosInst: AxiosInstance
  config: any
  setConfig: (file: boolean) => void

  apiApi: ApiApi
  zoneApi: ZoneApi
  modelApi: ModelApi
  terminalApi: TerminalApi
  cncInfoApi: CncInfoApi
  usersApi: UsersApi
  usergroupsApi: UsergroupsApi
  cncprogramApi: CncprogramApi
  materialApi: MaterialApi
  permissionsApi: PermissionsApi
  toolsApi: ToolsApi
  toolLibsApi: ToolLibsApi
  productionOrderApi: ProductionOrderApi
  combinationListApi: CombinationListApi
  fixtureApi: FixtureApi
  fixtureTypeApi: FixtureTypeApi
  toolParameterConfigApi: ToolParameterConfigApi
  palletLocationApi :PalletLocationApi
  palletTypeApi :PalletTypeApi
  assemblyInfoApi :AssemblyInfoApi
  assemblyQueueApi :AssemblyQueueApi

  constructor(authenticator?: any) {
    this.setConfig = (file) => {
      this.axiosInst.interceptors.request.use(async (req) => {
        if (authenticator) await authenticator.refreshToken();
        const token = authenticator ? authenticator.token : sessionStorage.getItem('token');
        if (!token) {
          return req;
        }

        if (file) {
          req.headers['Content-Type'] = 'multipart/form-data';
        } else {
          req.headers['Content-Type'] = 'application/json';
        }

        req.headers['Authorization'] = `Bearer ${token}`;

        return req;
      });
    }

    this.axiosInst = axios.create();

    this.axiosInst.interceptors.request.use(async (req) => {
      if (authenticator) await authenticator.refreshToken();
      const token = authenticator ? authenticator.token : sessionStorage.getItem('token');
      if (!token) {
        return req;
      }
      req.headers['Authorization'] = `Bearer ${token}`;

      return req;
    });

    this.axiosInst.interceptors.response.use((res: AxiosResponse) => {
      try {
        if (res === undefined) {
          store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未连接！', type: "error" } })
          return res
        }

        const refreshToken = sessionStorage.getItem('refresh')
        if (!refreshToken) return res
        axios.post(`${baseUrl}/api/token/refresh/`, { refresh: refreshToken }).then(r => {
          sessionStorage.setItem('token', r.data.access)
          sessionStorage.setItem('refresh', r.data.refresh)
        })

        const method = res.config.method;
        if (method === 'get') { }

        if (method === 'post') {
          if (!res.config.url?.includes('token')) {
            store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '操作成功！', type: "success" } })
          }
        }

        if (method === 'patch') {
          store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '操作成功！', type: "success" } })
        }

        if (method === 'delete') {
          store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '删除成功！', type: "success" } })
        }
      } catch (refreshError) {
        window.location.href = '/login'
      }
      return res
    }, async (error) => {
      if (error.response?.status === 401) {
        window.location.href = '/login'
      } else if (error.code === "ERR_NETWORK") {
        store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '未连接！', type: "error" } })
      } else if (error.response?.status === 500) {
        store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '500 服务器内部错误！', type: "error" } })
      } else {
        if (error.config.url.includes("production_order")) {
          if (error.config.method === 'post') {
            store?.dispatch({ type: "main/setOrderIdErrorInfo", payload: error.response.data })
          } else if (error.config.method === 'get') {
            if (error.config.url.includes("drawingfile")) {
              store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: error.response.data.error, type: "error" } })
            } else {
              store?.dispatch({ type: "cncProgram/setProcessList", payload: '' })
            }
          } else {
            store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: error.response.data.error, type: "error" } })
          }
        } else {
          store?.dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: error.response.data.error, type: "error" } })
        }

      }
    })

    this.apiApi = new ApiApi(config, undefined, this.axiosInst)
    this.zoneApi = new ZoneApi(config, undefined, this.axiosInst)
    this.modelApi = new ModelApi(config, undefined, this.axiosInst)
    this.terminalApi = new TerminalApi(config, undefined, this.axiosInst)
    this.cncInfoApi = new CncInfoApi(config, undefined, this.axiosInst)
    this.usersApi = new UsersApi(config, undefined, this.axiosInst)
    this.usergroupsApi = new UsergroupsApi(config, undefined, this.axiosInst)
    this.cncprogramApi = new CncprogramApi(config, undefined, this.axiosInst)
    this.materialApi = new MaterialApi(config, undefined, this.axiosInst)
    this.permissionsApi = new PermissionsApi(config, undefined, this.axiosInst)
    this.toolsApi = new ToolsApi(config, undefined, this.axiosInst)
    this.toolLibsApi = new ToolLibsApi(config, undefined, this.axiosInst)
    this.productionOrderApi = new ProductionOrderApi(config, undefined, this.axiosInst)
    this.combinationListApi = new CombinationListApi(config, undefined, this.axiosInst)
    this.fixtureApi = new FixtureApi(config, undefined, this.axiosInst)
    this.fixtureTypeApi = new FixtureTypeApi(config, undefined, this.axiosInst)
    this.toolParameterConfigApi = new ToolParameterConfigApi(config, undefined, this.axiosInst)
    this.palletLocationApi = new PalletLocationApi(config, undefined, this.axiosInst)
    this.palletTypeApi = new PalletTypeApi(config, undefined, this.axiosInst)
    this.assemblyInfoApi = new AssemblyInfoApi(config, undefined, this.axiosInst)
    this.assemblyQueueApi = new AssemblyQueueApi(config, undefined, this.axiosInst)
  }
}

export const publishEvent = async (
  eventType: string,
  data: any,
  options?: {
    channel?: string;
    userId?: string;
  }
) => {
  const response = await fetch(`${baseUrl}/api/sse/publish-event/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')}`,
    },
    body: JSON.stringify({
      type: eventType,
      data,
      channel: options?.channel || 'global-events',
      user_id: options?.userId || null,
    }),
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(`Failed to publish event: ${response.statusText}`);
  }

  return response.json();
};