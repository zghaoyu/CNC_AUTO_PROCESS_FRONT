# ModelApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**modelCreate**](#modelcreate) | **POST** /model/ | |
|[**modelDestroy**](#modeldestroy) | **DELETE** /model/ | |
|[**modelPartialUpdate**](#modelpartialupdate) | **PATCH** /model/ | |
|[**modelRetrieve**](#modelretrieve) | **GET** /model/ | |

# **modelCreate**
> modelCreate(modelSerializer)

添加模型数据

### Example

```typescript
import {
    ModelApi,
    Configuration,
    ModelSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ModelApi(configuration);

let modelSerializer: ModelSerializer; //

const { status, data } = await apiInstance.modelCreate(
    modelSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **modelSerializer** | **ModelSerializer**|  | |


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

# **modelDestroy**
> modelDestroy()

删除模型数据

### Example

```typescript
import {
    ModelApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ModelApi(configuration);

let id: number; //模型信息id (default to undefined)

const { status, data } = await apiInstance.modelDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | 模型信息id | defaults to undefined|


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

# **modelPartialUpdate**
> modelPartialUpdate()

更新模型数据

### Example

```typescript
import {
    ModelApi,
    Configuration,
    PatchedModelUpdateSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ModelApi(configuration);

let patchedModelUpdateSerializer: PatchedModelUpdateSerializer; // (optional)

const { status, data } = await apiInstance.modelPartialUpdate(
    patchedModelUpdateSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedModelUpdateSerializer** | **PatchedModelUpdateSerializer**|  | |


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

# **modelRetrieve**
> modelRetrieve()

获取模型信息

### Example

```typescript
import {
    ModelApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ModelApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.modelRetrieve(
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

