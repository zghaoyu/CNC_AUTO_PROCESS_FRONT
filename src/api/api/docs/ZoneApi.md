# ZoneApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**zoneCreate**](#zonecreate) | **POST** /zone/ | |
|[**zoneDestroy**](#zonedestroy) | **DELETE** /zone/ | |
|[**zoneRetrieve**](#zoneretrieve) | **GET** /zone/ | |
|[**zoneUpdate**](#zoneupdate) | **PUT** /zone/ | |

# **zoneCreate**
> zoneCreate(zoneSerializer)

添加区域数据

### Example

```typescript
import {
    ZoneApi,
    Configuration,
    ZoneSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ZoneApi(configuration);

let zoneSerializer: ZoneSerializer; //

const { status, data } = await apiInstance.zoneCreate(
    zoneSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **zoneSerializer** | **ZoneSerializer**|  | |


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

# **zoneDestroy**
> zoneDestroy()

删除区域信息

### Example

```typescript
import {
    ZoneApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ZoneApi(configuration);

let name: string; //区域名称 (default to undefined)

const { status, data } = await apiInstance.zoneDestroy(
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | 区域名称 | defaults to undefined|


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

# **zoneRetrieve**
> zoneRetrieve()

获取区域信息

### Example

```typescript
import {
    ZoneApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ZoneApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.zoneRetrieve(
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

# **zoneUpdate**
> zoneUpdate(zoneSerializer)

更新区域信息

### Example

```typescript
import {
    ZoneApi,
    Configuration,
    ZoneSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ZoneApi(configuration);

let zoneSerializer: ZoneSerializer; //

const { status, data } = await apiInstance.zoneUpdate(
    zoneSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **zoneSerializer** | **ZoneSerializer**|  | |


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

