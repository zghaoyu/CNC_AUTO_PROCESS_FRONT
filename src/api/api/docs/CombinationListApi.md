# CombinationListApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**combinationListCreate**](#combinationlistcreate) | **POST** /combination_list/ | |
|[**combinationListDestroy**](#combinationlistdestroy) | **DELETE** /combination_list/ | |
|[**combinationListDetailRetrieve**](#combinationlistdetailretrieve) | **GET** /combination_list/detail/ | |
|[**combinationListDownloadRetrieve**](#combinationlistdownloadretrieve) | **GET** /combination_list/download/ | |
|[**combinationListPartialUpdate**](#combinationlistpartialupdate) | **PATCH** /combination_list/ | |
|[**combinationListRetrieve**](#combinationlistretrieve) | **GET** /combination_list/ | |
|[**combinationListUpdateSeqIdPartialUpdate**](#combinationlistupdateseqidpartialupdate) | **PATCH** /combination_list/update_seq_id/ | |

# **combinationListCreate**
> combinationListCreate(combinationList)

组合生产订单

### Example

```typescript
import {
    CombinationListApi,
    Configuration,
    CombinationList
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let combinationList: CombinationList; //

const { status, data } = await apiInstance.combinationListCreate(
    combinationList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **combinationList** | **CombinationList**|  | |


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

# **combinationListDestroy**
> combinationListDestroy()

删除订单组合数据

### Example

```typescript
import {
    CombinationListApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let id: number; //订单组合id (default to undefined)

const { status, data } = await apiInstance.combinationListDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | 订单组合id | defaults to undefined|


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

# **combinationListDetailRetrieve**
> combinationListDetailRetrieve()

根据组合d查询对应信息

### Example

```typescript
import {
    CombinationListApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let combinationId: string; //订单组合的ID (default to undefined)

const { status, data } = await apiInstance.combinationListDetailRetrieve(
    combinationId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **combinationId** | [**string**] | 订单组合的ID | defaults to undefined|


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

# **combinationListDownloadRetrieve**
> combinationListDownloadRetrieve()

组合订单下载多个处理后的程序文件

### Example

```typescript
import {
    CombinationListApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let combinationListId: number; //组合订单id (default to undefined)
let orderIdProcessId: string; //订单id-工序id列表,格式：id1-id2,id3-id4 (default to undefined)

const { status, data } = await apiInstance.combinationListDownloadRetrieve(
    combinationListId,
    orderIdProcessId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **combinationListId** | [**number**] | 组合订单id | defaults to undefined|
| **orderIdProcessId** | [**string**] | 订单id-工序id列表,格式：id1-id2,id3-id4 | defaults to undefined|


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

# **combinationListPartialUpdate**
> combinationListPartialUpdate()

更新生产订单数据

### Example

```typescript
import {
    CombinationListApi,
    Configuration,
    PatchedCombinationListUpdate
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let patchedCombinationListUpdate: PatchedCombinationListUpdate; // (optional)

const { status, data } = await apiInstance.combinationListPartialUpdate(
    patchedCombinationListUpdate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedCombinationListUpdate** | **PatchedCombinationListUpdate**|  | |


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

# **combinationListRetrieve**
> combinationListRetrieve()

获取生产订单的组合信息

### Example

```typescript
import {
    CombinationListApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (default to undefined)
let cncId: number; //查询的CNC ID (optional) (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.combinationListRetrieve(
    endTime,
    startTime,
    cncId,
    limit,
    page
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **endTime** | [**string**] | 查询的结束时间（格式：YYYY-MM-DD） | defaults to undefined|
| **startTime** | [**string**] | 查询的开始时间（格式：YYYY-MM-DD） | defaults to undefined|
| **cncId** | [**number**] | 查询的CNC ID | (optional) defaults to undefined|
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

# **combinationListUpdateSeqIdPartialUpdate**
> combinationListUpdateSeqIdPartialUpdate()

交换seq_id的两个组合的id

### Example

```typescript
import {
    CombinationListApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CombinationListApi(configuration);

let sourceProdoctionId: string; //source_prodoction_id (default to undefined)
let targetProdoctionId: string; //target_prodoction_id (default to undefined)

const { status, data } = await apiInstance.combinationListUpdateSeqIdPartialUpdate(
    sourceProdoctionId,
    targetProdoctionId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sourceProdoctionId** | [**string**] | source_prodoction_id | defaults to undefined|
| **targetProdoctionId** | [**string**] | target_prodoction_id | defaults to undefined|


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

