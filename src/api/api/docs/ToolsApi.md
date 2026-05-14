# ToolsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**toolsCreate**](#toolscreate) | **POST** /tools/ | |
|[**toolsDestroy**](#toolsdestroy) | **DELETE** /tools/ | |
|[**toolsNamesRetrieve**](#toolsnamesretrieve) | **GET** /tools/names/ | |
|[**toolsPartialUpdate**](#toolspartialupdate) | **PATCH** /tools/ | |
|[**toolsRetrieve**](#toolsretrieve) | **GET** /tools/ | |
|[**toolsTypesRetrieve**](#toolstypesretrieve) | **GET** /tools/types/ | |

# **toolsCreate**
> toolsCreate(cncTools)

添加刀具数据

### Example

```typescript
import {
    ToolsApi,
    Configuration,
    CncTools
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolsApi(configuration);

let cncTools: CncTools; //

const { status, data } = await apiInstance.toolsCreate(
    cncTools
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cncTools** | **CncTools**|  | |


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

# **toolsDestroy**
> toolsDestroy()

删除刀具信息

### Example

```typescript
import {
    ToolsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolsApi(configuration);

let id: number; //刀具ID (default to undefined)
let libsId: number; //刀具库ID (optional) (default to undefined)

const { status, data } = await apiInstance.toolsDestroy(
    id,
    libsId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | 刀具ID | defaults to undefined|
| **libsId** | [**number**] | 刀具库ID | (optional) defaults to undefined|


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

# **toolsNamesRetrieve**
> toolsNamesRetrieve()

模糊查询刀具名称列表

### Example

```typescript
import {
    ToolsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolsApi(configuration);

let name: number; //刀具名所含字符 (optional) (default to undefined)

const { status, data } = await apiInstance.toolsNamesRetrieve(
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**number**] | 刀具名所含字符 | (optional) defaults to undefined|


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

# **toolsPartialUpdate**
> toolsPartialUpdate()

更新刀具信息

### Example

```typescript
import {
    ToolsApi,
    Configuration,
    PatchedCncToolsUpdate
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolsApi(configuration);

let patchedCncToolsUpdate: PatchedCncToolsUpdate; // (optional)

const { status, data } = await apiInstance.toolsPartialUpdate(
    patchedCncToolsUpdate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedCncToolsUpdate** | **PatchedCncToolsUpdate**|  | |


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

# **toolsRetrieve**
> toolsRetrieve()

获取刀具信息

### Example

```typescript
import {
    ToolsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolsApi(configuration);

let libsId: number; //刀具库ID (optional) (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let name: string; //刀具名称 (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)
let type: string; //刀具类型 (optional) (default to undefined)

const { status, data } = await apiInstance.toolsRetrieve(
    libsId,
    limit,
    name,
    page,
    type
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **libsId** | [**number**] | 刀具库ID | (optional) defaults to undefined|
| **limit** | [**number**] | 每页显示的数据条数（默认值：10） | (optional) defaults to undefined|
| **name** | [**string**] | 刀具名称 | (optional) defaults to undefined|
| **page** | [**number**] | 查询的页码 | (optional) defaults to undefined|
| **type** | [**string**] | 刀具类型 | (optional) defaults to undefined|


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

# **toolsTypesRetrieve**
> toolsTypesRetrieve()


### Example

```typescript
import {
    ToolsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolsApi(configuration);

const { status, data } = await apiInstance.toolsTypesRetrieve();
```

### Parameters
This endpoint does not have any parameters.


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

