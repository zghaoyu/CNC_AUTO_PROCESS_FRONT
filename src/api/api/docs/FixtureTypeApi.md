# FixtureTypeApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**fixtureTypeCreate**](#fixturetypecreate) | **POST** /fixture_type/ | |
|[**fixtureTypeDestroy**](#fixturetypedestroy) | **DELETE** /fixture_type/ | |
|[**fixtureTypeRetrieve**](#fixturetyperetrieve) | **GET** /fixture_type/ | |

# **fixtureTypeCreate**
> fixtureTypeCreate(fixtureType)

添加夹具类型

### Example

```typescript
import {
    FixtureTypeApi,
    Configuration,
    FixtureType
} from './api';

const configuration = new Configuration();
const apiInstance = new FixtureTypeApi(configuration);

let fixtureType: FixtureType; //

const { status, data } = await apiInstance.fixtureTypeCreate(
    fixtureType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fixtureType** | **FixtureType**|  | |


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

# **fixtureTypeDestroy**
> fixtureTypeDestroy()

删除夹具类型

### Example

```typescript
import {
    FixtureTypeApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new FixtureTypeApi(configuration);

let fixtureTypeName: string; //夹具类型 (default to undefined)

const { status, data } = await apiInstance.fixtureTypeDestroy(
    fixtureTypeName
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fixtureTypeName** | [**string**] | 夹具类型 | defaults to undefined|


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

# **fixtureTypeRetrieve**
> fixtureTypeRetrieve()

获取夹具类型

### Example

```typescript
import {
    FixtureTypeApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new FixtureTypeApi(configuration);

const { status, data } = await apiInstance.fixtureTypeRetrieve();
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

