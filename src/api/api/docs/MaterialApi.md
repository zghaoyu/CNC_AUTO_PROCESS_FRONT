# MaterialApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**materialCreate**](#materialcreate) | **POST** /material/ | |
|[**materialDestroy**](#materialdestroy) | **DELETE** /material/ | |
|[**materialGetcodeRetrieve**](#materialgetcoderetrieve) | **GET** /material/getcode/ | |
|[**materialRetrieve**](#materialretrieve) | **GET** /material/ | |

# **materialCreate**
> materialCreate(material)

添加材料信息

### Example

```typescript
import {
    MaterialApi,
    Configuration,
    Material
} from './api';

const configuration = new Configuration();
const apiInstance = new MaterialApi(configuration);

let material: Material; //

const { status, data } = await apiInstance.materialCreate(
    material
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **material** | **Material**|  | |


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

# **materialDestroy**
> materialDestroy()

删除材料信息

### Example

```typescript
import {
    MaterialApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MaterialApi(configuration);

let materialId: number; //材料ID (default to undefined)

const { status, data } = await apiInstance.materialDestroy(
    materialId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **materialId** | [**number**] | 材料ID | defaults to undefined|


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

# **materialGetcodeRetrieve**
> materialGetcodeRetrieve()

获取材料编码

### Example

```typescript
import {
    MaterialApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MaterialApi(configuration);

let orderId: string; //订单的唯一标识ID (default to undefined)

const { status, data } = await apiInstance.materialGetcodeRetrieve(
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

# **materialRetrieve**
> materialRetrieve()

获取材料信息

### Example

```typescript
import {
    MaterialApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MaterialApi(configuration);

let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10，最大值：50） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.materialRetrieve(
    endTime,
    startTime,
    limit,
    page
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **endTime** | [**string**] | 查询的结束时间（格式：YYYY-MM-DD） | defaults to undefined|
| **startTime** | [**string**] | 查询的开始时间（格式：YYYY-MM-DD） | defaults to undefined|
| **limit** | [**number**] | 每页显示的数据条数（默认值：10，最大值：50） | (optional) defaults to undefined|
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

