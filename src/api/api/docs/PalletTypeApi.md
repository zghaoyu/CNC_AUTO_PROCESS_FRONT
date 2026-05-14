# PalletTypeApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**palletTypeCreate**](#pallettypecreate) | **POST** /pallet_type/ | |
|[**palletTypeDestroy**](#pallettypedestroy) | **DELETE** /pallet_type/ | |
|[**palletTypePartialUpdate**](#pallettypepartialupdate) | **PATCH** /pallet_type/ | |
|[**palletTypeRetrieve**](#pallettyperetrieve) | **GET** /pallet_type/ | |

# **palletTypeCreate**
> palletTypeCreate(palletType)

添加托盘类型

### Example

```typescript
import {
    PalletTypeApi,
    Configuration,
    PalletType
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletTypeApi(configuration);

let palletType: PalletType; //

const { status, data } = await apiInstance.palletTypeCreate(
    palletType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **palletType** | **PalletType**|  | |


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

# **palletTypeDestroy**
> palletTypeDestroy()

删除托盘类型

### Example

```typescript
import {
    PalletTypeApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletTypeApi(configuration);

let palletType: string; //托盘类型 (default to undefined)

const { status, data } = await apiInstance.palletTypeDestroy(
    palletType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **palletType** | [**string**] | 托盘类型 | defaults to undefined|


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

# **palletTypePartialUpdate**
> palletTypePartialUpdate()

更新托盘类型

### Example

```typescript
import {
    PalletTypeApi,
    Configuration,
    PatchedPalletType
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletTypeApi(configuration);

let patchedPalletType: PatchedPalletType; // (optional)

const { status, data } = await apiInstance.palletTypePartialUpdate(
    patchedPalletType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedPalletType** | **PatchedPalletType**|  | |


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

# **palletTypeRetrieve**
> palletTypeRetrieve()

获取托盘类型

### Example

```typescript
import {
    PalletTypeApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PalletTypeApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.palletTypeRetrieve(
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

