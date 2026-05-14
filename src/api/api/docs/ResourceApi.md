# ResourceApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**resourceCreate**](#resourcecreate) | **POST** /resource/ | |
|[**resourceRetrieve**](#resourceretrieve) | **GET** /resource/ | |

# **resourceCreate**
> resourceCreate(resourceSerializer)

添加权限资源信息

### Example

```typescript
import {
    ResourceApi,
    Configuration,
    ResourceSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourceApi(configuration);

let resourceSerializer: ResourceSerializer; //

const { status, data } = await apiInstance.resourceCreate(
    resourceSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resourceSerializer** | **ResourceSerializer**|  | |


### Return type

void (empty response body)

### Authorization

[basicAuth](../README.md#basicAuth), [cookieAuth](../README.md#cookieAuth)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceRetrieve**
> resourceRetrieve()

获取权限资源信息

### Example

```typescript
import {
    ResourceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourceApi(configuration);

const { status, data } = await apiInstance.resourceRetrieve();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

[basicAuth](../README.md#basicAuth), [cookieAuth](../README.md#cookieAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

