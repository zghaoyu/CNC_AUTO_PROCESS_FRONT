# CncInfoApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**cncInfoCreate**](#cncinfocreate) | **POST** /cnc_info/ | |
|[**cncInfoDestroy**](#cncinfodestroy) | **DELETE** /cnc_info/ | |
|[**cncInfoMachingCncNameRetrieve**](#cncinfomachingcncnameretrieve) | **GET** /cnc_info/maching_cnc_name/ | |
|[**cncInfoPartialUpdate**](#cncinfopartialupdate) | **PATCH** /cnc_info/ | |
|[**cncInfoRetrieve**](#cncinforetrieve) | **GET** /cnc_info/ | |

# **cncInfoCreate**
> cncInfoCreate(cncInfoSerializer)

创建CNC

### Example

```typescript
import {
    CncInfoApi,
    Configuration,
    CncInfoSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new CncInfoApi(configuration);

let cncInfoSerializer: CncInfoSerializer; //

const { status, data } = await apiInstance.cncInfoCreate(
    cncInfoSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cncInfoSerializer** | **CncInfoSerializer**|  | |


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

# **cncInfoDestroy**
> cncInfoDestroy()

删除CNC信息数据

### Example

```typescript
import {
    CncInfoApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncInfoApi(configuration);

let id: number; //CNC ID (default to undefined)

const { status, data } = await apiInstance.cncInfoDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | CNC ID | defaults to undefined|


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

# **cncInfoMachingCncNameRetrieve**
> cncInfoMachingCncNameRetrieve()

根据cnc名称模糊查询所有的CNC

### Example

```typescript
import {
    CncInfoApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncInfoApi(configuration);

let cncName: string; //模糊的cnc_name (default to undefined)

const { status, data } = await apiInstance.cncInfoMachingCncNameRetrieve(
    cncName
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cncName** | [**string**] | 模糊的cnc_name | defaults to undefined|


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

# **cncInfoPartialUpdate**
> cncInfoPartialUpdate()

修改CNC信息数据

### Example

```typescript
import {
    CncInfoApi,
    Configuration,
    PatchedCncInfoUpdateSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new CncInfoApi(configuration);

let patchedCncInfoUpdateSerializer: PatchedCncInfoUpdateSerializer; // (optional)

const { status, data } = await apiInstance.cncInfoPartialUpdate(
    patchedCncInfoUpdateSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedCncInfoUpdateSerializer** | **PatchedCncInfoUpdateSerializer**|  | |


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

# **cncInfoRetrieve**
> cncInfoRetrieve()

获取CNC

### Example

```typescript
import {
    CncInfoApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncInfoApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.cncInfoRetrieve(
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

