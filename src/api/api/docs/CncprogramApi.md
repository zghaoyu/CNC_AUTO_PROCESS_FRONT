# CncprogramApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**cncprogramAllorderidRetrieve**](#cncprogramallorderidretrieve) | **GET** /cncprogram/allorderid/ | |
|[**cncprogramCreate**](#cncprogramcreate) | **POST** /cncprogram/ | |
|[**cncprogramDestroy**](#cncprogramdestroy) | **DELETE** /cncprogram/ | |
|[**cncprogramDownloadRetrieve**](#cncprogramdownloadretrieve) | **GET** /cncprogram/download/ | |
|[**cncprogramExistedSubRetrieve**](#cncprogramexistedsubretrieve) | **GET** /cncprogram/existed_sub/ | |
|[**cncprogramFixturePicRetrieve**](#cncprogramfixturepicretrieve) | **GET** /cncprogram/fixture_pic/ | |
|[**cncprogramHistoryRetrieve**](#cncprogramhistoryretrieve) | **GET** /cncprogram/history/ | |
|[**cncprogramPartialUpdate**](#cncprogrampartialupdate) | **PATCH** /cncprogram/ | |
|[**cncprogramProcessIdRetrieve**](#cncprogramprocessidretrieve) | **GET** /cncprogram/processId/ | |
|[**cncprogramRetrieve**](#cncprogramretrieve) | **GET** /cncprogram/ | |

# **cncprogramAllorderidRetrieve**
> cncprogramAllorderidRetrieve()

根据订单id查询与其所对应的所有工序id

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (default to undefined)

const { status, data } = await apiInstance.cncprogramAllorderidRetrieve(
    endTime,
    startTime
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **endTime** | [**string**] | 查询的结束时间（格式：YYYY-MM-DD） | defaults to undefined|
| **startTime** | [**string**] | 查询的开始时间（格式：YYYY-MM-DD） | defaults to undefined|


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

# **cncprogramCreate**
> cncprogramCreate(cncProgramSerializer)

添加CNC程序信息

### Example

```typescript
import {
    CncprogramApi,
    Configuration,
    CncProgramSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let cncProgramSerializer: CncProgramSerializer; //

const { status, data } = await apiInstance.cncprogramCreate(
    cncProgramSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cncProgramSerializer** | **CncProgramSerializer**|  | |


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

# **cncprogramDestroy**
> cncprogramDestroy()

删除CNC程序信息

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let id: string; //cnc_prgram主键id (optional) (default to undefined)

const { status, data } = await apiInstance.cncprogramDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | cnc_prgram主键id | (optional) defaults to undefined|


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

# **cncprogramDownloadRetrieve**
> cncprogramDownloadRetrieve()

下载程序文件

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let id: string; //cnc_prgram主键id (optional) (default to undefined)
let productionOrderId: string; //生产订单主键id (optional) (default to undefined)

const { status, data } = await apiInstance.cncprogramDownloadRetrieve(
    id,
    productionOrderId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | cnc_prgram主键id | (optional) defaults to undefined|
| **productionOrderId** | [**string**] | 生产订单主键id | (optional) defaults to undefined|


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

# **cncprogramExistedSubRetrieve**
> cncprogramExistedSubRetrieve()

根据订单id与工序id查询已有子程序序号

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let orderId: string; //erp的订单ID (default to undefined)
let processId: string; //process_id (default to undefined)

const { status, data } = await apiInstance.cncprogramExistedSubRetrieve(
    orderId,
    processId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] | erp的订单ID | defaults to undefined|
| **processId** | [**string**] | process_id | defaults to undefined|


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

# **cncprogramFixturePicRetrieve**
> cncprogramFixturePicRetrieve()

订单ID查询相应的装夹文件文件

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let prodoctionId: string; //prodoction_id (default to undefined)

const { status, data } = await apiInstance.cncprogramFixturePicRetrieve(
    prodoctionId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **prodoctionId** | [**string**] | prodoction_id | defaults to undefined|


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

# **cncprogramHistoryRetrieve**
> cncprogramHistoryRetrieve()

根据订单id与时间范围查询相应的订单信息及刀具列表

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let orderId: string; //订单的唯一标识ID (default to undefined)
let processId: string; //与订单id所对应的工序id (default to undefined)
let day: string; //查询天数，默认近期一周(7) (optional) (default to undefined)
let limit: number; //查询历史记录条数,默认5 (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.cncprogramHistoryRetrieve(
    orderId,
    processId,
    day,
    limit,
    page
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] | 订单的唯一标识ID | defaults to undefined|
| **processId** | [**string**] | 与订单id所对应的工序id | defaults to undefined|
| **day** | [**string**] | 查询天数，默认近期一周(7) | (optional) defaults to undefined|
| **limit** | [**number**] | 查询历史记录条数,默认5 | (optional) defaults to undefined|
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

# **cncprogramPartialUpdate**
> cncprogramPartialUpdate()

更新程序文件

### Example

```typescript
import {
    CncprogramApi,
    Configuration,
    PatchedCncProgramSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let patchedCncProgramSerializer: PatchedCncProgramSerializer; // (optional)

const { status, data } = await apiInstance.cncprogramPartialUpdate(
    patchedCncProgramSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedCncProgramSerializer** | **PatchedCncProgramSerializer**|  | |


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

# **cncprogramProcessIdRetrieve**
> cncprogramProcessIdRetrieve()

根据订单id查询与其所对应的所有工序id

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let orderId: string; //订单的唯一标识ID (default to undefined)

const { status, data } = await apiInstance.cncprogramProcessIdRetrieve(
    orderId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] | 订单的唯一标识ID | defaults to undefined|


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

# **cncprogramRetrieve**
> cncprogramRetrieve()

根据订单id与时间范围查询相应的订单信息及刀具列表

### Example

```typescript
import {
    CncprogramApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CncprogramApi(configuration);

let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (optional) (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10，最大值：50） (optional) (default to undefined)
let orderId: string; //订单的唯一标识ID (optional) (default to undefined)
let orderState: string; //order_state：已加工/未加工/全部 (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)
let processId: string; //与订单id所对应的工序id (optional) (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (optional) (default to undefined)

const { status, data } = await apiInstance.cncprogramRetrieve(
    endTime,
    limit,
    orderId,
    orderState,
    page,
    processId,
    startTime
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **endTime** | [**string**] | 查询的结束时间（格式：YYYY-MM-DD） | (optional) defaults to undefined|
| **limit** | [**number**] | 每页显示的数据条数（默认值：10，最大值：50） | (optional) defaults to undefined|
| **orderId** | [**string**] | 订单的唯一标识ID | (optional) defaults to undefined|
| **orderState** | [**string**] | order_state：已加工/未加工/全部 | (optional) defaults to undefined|
| **page** | [**number**] | 查询的页码 | (optional) defaults to undefined|
| **processId** | [**string**] | 与订单id所对应的工序id | (optional) defaults to undefined|
| **startTime** | [**string**] | 查询的开始时间（格式：YYYY-MM-DD） | (optional) defaults to undefined|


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

