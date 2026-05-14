# UsersApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usersCreate**](#userscreate) | **POST** /users/ | |
|[**usersDestroy**](#usersdestroy) | **DELETE** /users/ | |
|[**usersPartialUpdate**](#userspartialupdate) | **PATCH** /users/ | |
|[**usersRetrieve**](#usersretrieve) | **GET** /users/ | |

# **usersCreate**
> usersCreate(userCreate)

添加用户信息

### Example

```typescript
import {
    UsersApi,
    Configuration,
    UserCreate
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let userCreate: UserCreate; //

const { status, data } = await apiInstance.usersCreate(
    userCreate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userCreate** | **UserCreate**|  | |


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

# **usersDestroy**
> usersDestroy()

删除指定用户

### Example

```typescript
import {
    UsersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let username: string; //用户名 (default to undefined)

const { status, data } = await apiInstance.usersDestroy(
    username
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **username** | [**string**] | 用户名 | defaults to undefined|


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

# **usersPartialUpdate**
> usersPartialUpdate()

部分更新用户信息

### Example

```typescript
import {
    UsersApi,
    Configuration,
    PatchedUserCreate
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let patchedUserCreate: PatchedUserCreate; // (optional)

const { status, data } = await apiInstance.usersPartialUpdate(
    patchedUserCreate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedUserCreate** | **PatchedUserCreate**|  | |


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

# **usersRetrieve**
> usersRetrieve()

根据参数查询用户信息

### Example

```typescript
import {
    UsersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10，最大值：50） (default to undefined)
let page: number; //查询的页码 (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (default to undefined)
let usergroupName: string; //用户所属的用户组名 (optional) (default to undefined)
let username: string; //用户名 (optional) (default to undefined)

const { status, data } = await apiInstance.usersRetrieve(
    endTime,
    limit,
    page,
    startTime,
    usergroupName,
    username
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **endTime** | [**string**] | 查询的结束时间（格式：YYYY-MM-DD） | defaults to undefined|
| **limit** | [**number**] | 每页显示的数据条数（默认值：10，最大值：50） | defaults to undefined|
| **page** | [**number**] | 查询的页码 | defaults to undefined|
| **startTime** | [**string**] | 查询的开始时间（格式：YYYY-MM-DD） | defaults to undefined|
| **usergroupName** | [**string**] | 用户所属的用户组名 | (optional) defaults to undefined|
| **username** | [**string**] | 用户名 | (optional) defaults to undefined|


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

