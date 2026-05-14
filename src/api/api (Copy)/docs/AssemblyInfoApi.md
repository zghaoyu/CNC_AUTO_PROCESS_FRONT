# AssemblyInfoApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**assemblyInfoCreate**](#assemblyinfocreate) | **POST** /assembly_info/ | |
|[**assemblyInfoDestroy**](#assemblyinfodestroy) | **DELETE** /assembly_info/ | |
|[**assemblyInfoRetrieve**](#assemblyinforetrieve) | **GET** /assembly_info/ | |

# **assemblyInfoCreate**
> assemblyInfoCreate()

添加组合料信息

### Example

```typescript
import {
    AssemblyInfoApi,
    Configuration,
    AssemblyInfo
} from './api';

const configuration = new Configuration();
const apiInstance = new AssemblyInfoApi(configuration);

let assemblyInfo: AssemblyInfo; // (optional)

const { status, data } = await apiInstance.assemblyInfoCreate(
    assemblyInfo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **assemblyInfo** | **AssemblyInfo**|  | |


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

# **assemblyInfoDestroy**
> assemblyInfoDestroy()

删除组合料信息

### Example

```typescript
import {
    AssemblyInfoApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AssemblyInfoApi(configuration);

let materialId: string; //材料ID (default to undefined)

const { status, data } = await apiInstance.assemblyInfoDestroy(
    materialId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **materialId** | [**string**] | 材料ID | defaults to undefined|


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

# **assemblyInfoRetrieve**
> assemblyInfoRetrieve()

获取组合料信息

### Example

```typescript
import {
    AssemblyInfoApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AssemblyInfoApi(configuration);

const { status, data } = await apiInstance.assemblyInfoRetrieve();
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

