# PalletLocationApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**palletLocationCreate**](#palletlocationcreate) | **POST** /pallet_location/ | |
|[**palletLocationDestroy**](#palletlocationdestroy) | **DELETE** /pallet_location/ | |
|[**palletLocationPartialUpdate**](#palletlocationpartialupdate) | **PATCH** /pallet_location/ | |
|[**palletLocationRetrieve**](#palletlocationretrieve) | **GET** /pallet_location/ | |

# **palletLocationCreate**
> palletLocationCreate(palletLocation)

添加托盘位置信息

### Example

```typescript
import {
    PalletLocationApi,
    Configuration,
    PalletLocation
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletLocationApi(configuration);

let palletLocation: PalletLocation; //

const { status, data } = await apiInstance.palletLocationCreate(
    palletLocation
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **palletLocation** | **PalletLocation**|  | |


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

# **palletLocationDestroy**
> palletLocationDestroy()

删除托盘位置信息

### Example

```typescript
import {
    PalletLocationApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletLocationApi(configuration);

let location: string; //托盘位置 (default to undefined)

const { status, data } = await apiInstance.palletLocationDestroy(
    location
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **location** | [**string**] | 托盘位置 | defaults to undefined|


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

# **palletLocationPartialUpdate**
> palletLocationPartialUpdate()

更新托盘位置

### Example

```typescript
import {
    PalletLocationApi,
    Configuration,
    PatchedPalletLocation
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletLocationApi(configuration);

let patchedPalletLocation: PatchedPalletLocation; // (optional)

const { status, data } = await apiInstance.palletLocationPartialUpdate(
    patchedPalletLocation
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedPalletLocation** | **PatchedPalletLocation**|  | |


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

# **palletLocationRetrieve**
> palletLocationRetrieve()

获取托盘位置信息

### Example

```typescript
import {
    PalletLocationApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletLocationApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.palletLocationRetrieve(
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

