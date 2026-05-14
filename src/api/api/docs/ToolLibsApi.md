# ToolLibsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**toolLibsCreate**](#toollibscreate) | **POST** /tool_libs/ | |
|[**toolLibsDestroy**](#toollibsdestroy) | **DELETE** /tool_libs/ | |
|[**toolLibsPartialUpdate**](#toollibspartialupdate) | **PATCH** /tool_libs/ | |
|[**toolLibsRetrieve**](#toollibsretrieve) | **GET** /tool_libs/ | |

# **toolLibsCreate**
> toolLibsCreate(cncToolLibs)

添加刀具库信息

### Example

```typescript
import {
    ToolLibsApi,
    Configuration,
    CncToolLibs
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolLibsApi(configuration);

let cncToolLibs: CncToolLibs; //

const { status, data } = await apiInstance.toolLibsCreate(
    cncToolLibs
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cncToolLibs** | **CncToolLibs**|  | |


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

# **toolLibsDestroy**
> toolLibsDestroy()

删除刀具库信息

### Example

```typescript
import {
    ToolLibsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolLibsApi(configuration);

let id: number; //刀具库ID (default to undefined)

const { status, data } = await apiInstance.toolLibsDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | 刀具库ID | defaults to undefined|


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

# **toolLibsPartialUpdate**
> toolLibsPartialUpdate()

更新刀具库信息

### Example

```typescript
import {
    ToolLibsApi,
    Configuration,
    PatchedCncToolLibs
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolLibsApi(configuration);

let patchedCncToolLibs: PatchedCncToolLibs; // (optional)

const { status, data } = await apiInstance.toolLibsPartialUpdate(
    patchedCncToolLibs
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedCncToolLibs** | **PatchedCncToolLibs**|  | |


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

# **toolLibsRetrieve**
> toolLibsRetrieve()

获取刀具库信息

### Example

```typescript
import {
    ToolLibsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolLibsApi(configuration);

const { status, data } = await apiInstance.toolLibsRetrieve();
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

