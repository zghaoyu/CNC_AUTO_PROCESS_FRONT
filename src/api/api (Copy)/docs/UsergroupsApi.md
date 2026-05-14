# UsergroupsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usergroupsCreate**](#usergroupscreate) | **POST** /usergroups/ | |
|[**usergroupsDestroy**](#usergroupsdestroy) | **DELETE** /usergroups/ | |
|[**usergroupsPartialUpdate**](#usergroupspartialupdate) | **PATCH** /usergroups/ | |
|[**usergroupsRetrieve**](#usergroupsretrieve) | **GET** /usergroups/ | |

# **usergroupsCreate**
> usergroupsCreate(usergroupSerializer)

添加用户组信息

### Example

```typescript
import {
    UsergroupsApi,
    Configuration,
    UsergroupSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new UsergroupsApi(configuration);

let usergroupSerializer: UsergroupSerializer; //

const { status, data } = await apiInstance.usergroupsCreate(
    usergroupSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **usergroupSerializer** | **UsergroupSerializer**|  | |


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

# **usergroupsDestroy**
> usergroupsDestroy()

删除用户组信息

### Example

```typescript
import {
    UsergroupsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsergroupsApi(configuration);

let groupName: string; //用户组名称 (default to undefined)

const { status, data } = await apiInstance.usergroupsDestroy(
    groupName
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **groupName** | [**string**] | 用户组名称 | defaults to undefined|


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

# **usergroupsPartialUpdate**
> usergroupsPartialUpdate(usergroupSerializer)

修改/更新用户组信息

### Example

```typescript
import {
    UsergroupsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsergroupsApi(configuration);

let usergroupSerializer: Array<UsergroupSerializer>; //

const { status, data } = await apiInstance.usergroupsPartialUpdate(
    usergroupSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **usergroupSerializer** | **Array<UsergroupSerializer>**|  | |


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

# **usergroupsRetrieve**
> usergroupsRetrieve()

获取用户组信息

### Example

```typescript
import {
    UsergroupsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsergroupsApi(configuration);

const { status, data } = await apiInstance.usergroupsRetrieve();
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

