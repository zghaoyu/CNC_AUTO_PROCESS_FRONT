# ProductionOrderApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**productionOrderAllProcessOpseqRetrieve**](#productionorderallprocessopseqretrieve) | **GET** /production_order/allProcess/opseq/ | |
|[**productionOrderCreate**](#productionordercreate) | **POST** /production_order/ | |
|[**productionOrderDestroy**](#productionorderdestroy) | **DELETE** /production_order/ | |
|[**productionOrderDrawingfileRetrieve**](#productionorderdrawingfileretrieve) | **GET** /production_order/drawingfile/ | |
|[**productionOrderMatchingOrderRetrieve**](#productionordermatchingorderretrieve) | **GET** /production_order/matching_order | |
|[**productionOrderMaterialListRetrieve**](#productionordermateriallistretrieve) | **GET** /production_order/material_list | |
|[**productionOrderPartialUpdate**](#productionorderpartialupdate) | **PATCH** /production_order/ | |
|[**productionOrderRetrieve**](#productionorderretrieve) | **GET** /production_order/ | |
|[**productionOrderUncombinedRetrieve**](#productionorderuncombinedretrieve) | **GET** /production_order/uncombined/ | |
|[**productionOrderUnprocessOpseqRetrieve**](#productionorderunprocessopseqretrieve) | **GET** /production_order/unprocess/opseq/ | |

# **productionOrderAllProcessOpseqRetrieve**
> productionOrderAllProcessOpseqRetrieve()

根据订单id查询与其所对应的所有工序id

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let orderId: string; //erp的订单ID (default to undefined)

const { status, data } = await apiInstance.productionOrderAllProcessOpseqRetrieve(
    orderId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] | erp的订单ID | defaults to undefined|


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

# **productionOrderCreate**
> productionOrderCreate()

添加生产订单数据

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration,
    ProductionOrder
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let productionOrder: ProductionOrder; // (optional)

const { status, data } = await apiInstance.productionOrderCreate(
    productionOrder
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productionOrder** | **ProductionOrder**|  | |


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

# **productionOrderDestroy**
> productionOrderDestroy()

删除生产订单数据

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let id: number; //生产订单id (default to undefined)

const { status, data } = await apiInstance.productionOrderDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | 生产订单id | defaults to undefined|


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

# **productionOrderDrawingfileRetrieve**
> productionOrderDrawingfileRetrieve()

根据图纸id查询相应的文件

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let drawingId: string; //图纸id (default to undefined)
let orderId: string; //order_id (default to undefined)

const { status, data } = await apiInstance.productionOrderDrawingfileRetrieve(
    drawingId,
    orderId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **drawingId** | [**string**] | 图纸id | defaults to undefined|
| **orderId** | [**string**] | order_id | defaults to undefined|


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

# **productionOrderMatchingOrderRetrieve**
> productionOrderMatchingOrderRetrieve()

根据订单id查询与其所对应的所有工序id

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let order: string; //模糊的order (default to undefined)

const { status, data } = await apiInstance.productionOrderMatchingOrderRetrieve(
    order
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **order** | [**string**] | 模糊的order | defaults to undefined|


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

# **productionOrderMaterialListRetrieve**
> productionOrderMaterialListRetrieve()


### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

const { status, data } = await apiInstance.productionOrderMaterialListRetrieve();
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

# **productionOrderPartialUpdate**
> productionOrderPartialUpdate()

更新生产订单数据

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration,
    PatchedProductionOrderUpdate
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let patchedProductionOrderUpdate: PatchedProductionOrderUpdate; // (optional)

const { status, data } = await apiInstance.productionOrderPartialUpdate(
    patchedProductionOrderUpdate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedProductionOrderUpdate** | **PatchedProductionOrderUpdate**|  | |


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

# **productionOrderRetrieve**
> productionOrderRetrieve()

获取生产订单信息

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let drawingId: string; //图纸号 (optional) (default to undefined)
let endTime: string; //查询的结束时间（格式：YYYY-MM-DD） (optional) (default to undefined)
let limit: number; //每页显示的数据条数（默认值：10） (optional) (default to undefined)
let materialType: string; //material_type (optional) (default to undefined)
let orderId: string; //图纸号 (optional) (default to undefined)
let page: number; //查询的页码 (optional) (default to undefined)
let startTime: string; //查询的开始时间（格式：YYYY-MM-DD） (optional) (default to undefined)
let state: string; //状态 (optional) (default to undefined)

const { status, data } = await apiInstance.productionOrderRetrieve(
    drawingId,
    endTime,
    limit,
    materialType,
    orderId,
    page,
    startTime,
    state
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **drawingId** | [**string**] | 图纸号 | (optional) defaults to undefined|
| **endTime** | [**string**] | 查询的结束时间（格式：YYYY-MM-DD） | (optional) defaults to undefined|
| **limit** | [**number**] | 每页显示的数据条数（默认值：10） | (optional) defaults to undefined|
| **materialType** | [**string**] | material_type | (optional) defaults to undefined|
| **orderId** | [**string**] | 图纸号 | (optional) defaults to undefined|
| **page** | [**number**] | 查询的页码 | (optional) defaults to undefined|
| **startTime** | [**string**] | 查询的开始时间（格式：YYYY-MM-DD） | (optional) defaults to undefined|
| **state** | [**string**] | 状态 | (optional) defaults to undefined|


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

# **productionOrderUncombinedRetrieve**
> productionOrderUncombinedRetrieve()

返回    返回所有状态为\"未组合\"的生产订单 仅包含id, order_id, process_id三个字段

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

const { status, data } = await apiInstance.productionOrderUncombinedRetrieve();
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

# **productionOrderUnprocessOpseqRetrieve**
> productionOrderUnprocessOpseqRetrieve()

根据订单id查询与其所对应的所有工序id

### Example

```typescript
import {
    ProductionOrderApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductionOrderApi(configuration);

let orderId: string; //erp的订单ID (default to undefined)

const { status, data } = await apiInstance.productionOrderUnprocessOpseqRetrieve(
    orderId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] | erp的订单ID | defaults to undefined|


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

