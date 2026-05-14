# TerminalApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**terminalCreate**](#terminalcreate) | **POST** /terminal/ | |
|[**terminalDestroy**](#terminaldestroy) | **DELETE** /terminal/ | |
|[**terminalRetrieve**](#terminalretrieve) | **GET** /terminal/ | |
|[**terminalUpdate**](#terminalupdate) | **PUT** /terminal/ | |

# **terminalCreate**
> terminalCreate(terminalSerializer)

添加终端数据

### Example

```typescript
import {
    TerminalApi,
    Configuration,
    TerminalSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new TerminalApi(configuration);

let terminalSerializer: TerminalSerializer; //

const { status, data } = await apiInstance.terminalCreate(
    terminalSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **terminalSerializer** | **TerminalSerializer**|  | |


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

# **terminalDestroy**
> terminalDestroy()

删除终端数据

### Example

```typescript
import {
    TerminalApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TerminalApi(configuration);

let id: string; //终端ID (default to undefined)

const { status, data } = await apiInstance.terminalDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | 终端ID | defaults to undefined|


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

# **terminalRetrieve**
> terminalRetrieve()

获取终端信息

### Example

```typescript
import {
    TerminalApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TerminalApi(configuration);

let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)

const { status, data } = await apiInstance.terminalRetrieve(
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

# **terminalUpdate**
> terminalUpdate(terminalSerializer)

更新终端数据

### Example

```typescript
import {
    TerminalApi,
    Configuration,
    TerminalSerializer
} from './api';

const configuration = new Configuration();
const apiInstance = new TerminalApi(configuration);

let terminalSerializer: TerminalSerializer; //

const { status, data } = await apiInstance.terminalUpdate(
    terminalSerializer
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **terminalSerializer** | **TerminalSerializer**|  | |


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

