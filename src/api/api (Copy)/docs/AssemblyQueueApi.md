# AssemblyQueueApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**assemblyQueueRetrieve**](#assemblyqueueretrieve) | **GET** /assembly_queue/ | |

# **assemblyQueueRetrieve**
> assemblyQueueRetrieve()

获取组合队列信息

### Example

```typescript
import {
    AssemblyQueueApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AssemblyQueueApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.assemblyQueueRetrieve(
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

