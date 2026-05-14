# FixtureApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**fixtureCreate**](#fixturecreate) | **POST** /fixture/ | |
|[**fixtureDestroy**](#fixturedestroy) | **DELETE** /fixture/ | |
|[**fixtureRetrieve**](#fixtureretrieve) | **GET** /fixture/ | |

# **fixtureCreate**
> fixtureCreate(fixtureSerializere)

添加夹具信息

### Example

```typescript
import {
    FixtureApi,
    Configuration,
    FixtureSerializere
} from './api';

const configuration = new Configuration();
const apiInstance = new FixtureApi(configuration);

let fixtureSerializere: FixtureSerializere; //

const { status, data } = await apiInstance.fixtureCreate(
    fixtureSerializere
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fixtureSerializere** | **FixtureSerializere**|  | |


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

# **fixtureDestroy**
> fixtureDestroy()

删除夹具信息

### Example

```typescript
import {
    FixtureApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new FixtureApi(configuration);

let fixtureId: string; //夹具ID (default to undefined)

const { status, data } = await apiInstance.fixtureDestroy(
    fixtureId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fixtureId** | [**string**] | 夹具ID | defaults to undefined|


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

# **fixtureRetrieve**
> fixtureRetrieve()

获取夹具信息

### Example

```typescript
import {
    FixtureApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new FixtureApi(configuration);

let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10，最大值：50） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.fixtureRetrieve(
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

