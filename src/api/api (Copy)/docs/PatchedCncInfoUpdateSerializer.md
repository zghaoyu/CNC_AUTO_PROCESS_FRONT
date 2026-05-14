# PatchedCncInfoUpdateSerializer


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [readonly] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**terminal** | **string** |  | [optional] [default to undefined]
**max_tool_count** | **number** |  | [optional] [default to undefined]
**schedule_enable** | **boolean** |  | [optional] [default to undefined]
**state** | **string** |  | [optional] [default to undefined]
**created_time** | **string** |  | [optional] [readonly] [default to undefined]
**zone** | **string** |  | [optional] [default to undefined]
**model** | **number** |  | [optional] [default to undefined]
**tool_lib** | **number** | 设备绑定的刀具库ID | [optional] [default to undefined]
**creator** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedCncInfoUpdateSerializer } from './api';

const instance: PatchedCncInfoUpdateSerializer = {
    id,
    name,
    terminal,
    max_tool_count,
    schedule_enable,
    state,
    created_time,
    zone,
    model,
    tool_lib,
    creator,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
