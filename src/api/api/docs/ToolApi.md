# ToolApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**toolCreate**](#toolcreate) | **POST** /tool/ | |
|[**toolDestroy**](#tooldestroy) | **DELETE** /tool/ | |
|[**toolRetrieve**](#toolretrieve) | **GET** /tool/ | |
|[**toolUpdate**](#toolupdate) | **PUT** /tool/ | |

# **toolCreate**
> toolCreate(toolSerializer)

添加刀具数据

### Example

```typescript
import {
    ToolApi,
    Configuration,
    ToolSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolApi(configuration);

let toolSerializer: ToolSerializer; //

const { status, data } = await apiInstance.toolCreate(
    toolSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **toolSerializer** | **ToolSerializer**|  | |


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

# **toolDestroy**
> toolDestroy()

删除刀具信息

### Example

```typescript
import {
    ToolApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolApi(configuration);

let id: number; //刀具ID (default to undefined)

const { status, data } = await apiInstance.toolDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | 刀具ID | defaults to undefined|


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

# **toolRetrieve**
> toolRetrieve()

获取刀具信息

### Example

```typescript
import {
    ToolApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolApi(configuration);

const { status, data } = await apiInstance.toolRetrieve();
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

# **toolUpdate**
> toolUpdate(toolSerializer)

更新刀具信息

### Example

```typescript
import {
    ToolApi,
    Configuration,
    ToolSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ToolApi(configuration);

let toolSerializer: ToolSerializer; //

const { status, data } = await apiInstance.toolUpdate(
    toolSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **toolSerializer** | **ToolSerializer**|  | |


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

