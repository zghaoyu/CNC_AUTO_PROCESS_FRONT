# ToolParameterConfigApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**toolParameterConfigCreate**](#toolparameterconfigcreate) | **POST** /tool_parameter_config/ | |
|[**toolParameterConfigDestroy**](#toolparameterconfigdestroy) | **DELETE** /tool_parameter_config/ | |
|[**toolParameterConfigRetrieve**](#toolparameterconfigretrieve) | **GET** /tool_parameter_config/ | |
|[**toolParameterConfigUpdate**](#toolparameterconfigupdate) | **PUT** /tool_parameter_config/ | |

# **toolParameterConfigCreate**
> toolParameterConfigCreate(toolParameterConfig)

添加刀具参数配置数据

### Example

```typescript
import {
    ToolParameterConfigApi,
    Configuration,
    ToolParameterConfig
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolParameterConfigApi(configuration);

let toolParameterConfig: ToolParameterConfig; //

const { status, data } = await apiInstance.toolParameterConfigCreate(
    toolParameterConfig
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **toolParameterConfig** | **ToolParameterConfig**|  | |


### Return type

void (empty response body)

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **toolParameterConfigDestroy**
> toolParameterConfigDestroy()

删除配置数据

### Example

```typescript
import {
    ToolParameterConfigApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolParameterConfigApi(configuration);

let id: string; //刀具配置id (default to undefined)

const { status, data } = await apiInstance.toolParameterConfigDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | 刀具配置id | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **toolParameterConfigRetrieve**
> toolParameterConfigRetrieve()

获取刀具参数配置信息

### Example

```typescript
import {
    ToolParameterConfigApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolParameterConfigApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.toolParameterConfigRetrieve(
    limit,
    page
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] | 每页显示的数据条数（默认值：10） | (optional) defaults to undefined|
| **page** | [**number**] | 查询的页码 | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **toolParameterConfigUpdate**
> toolParameterConfigUpdate(toolParameterConfig)

更新刀具参数配置数据

### Example

```typescript
import {
    ToolParameterConfigApi,
    Configuration,
    ToolParameterConfig
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolParameterConfigApi(configuration);

let toolParameterConfig: ToolParameterConfig; //

const { status, data } = await apiInstance.toolParameterConfigUpdate(
    toolParameterConfig
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **toolParameterConfig** | **ToolParameterConfig**|  | |


### Return type

void (empty response body)

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

