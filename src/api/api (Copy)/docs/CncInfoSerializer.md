# CncInfoSerializer


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [default to undefined]
**zone** | **string** |  | [default to undefined]
**terminal** | **string** |  | [optional] [default to undefined]
**model** | **number** |  | [default to undefined]
**schedule_enable** | **boolean** |  | [default to undefined]
**tool_lib** | **number** | 设备绑定的刀具库ID | [optional] [default to undefined]
**state** | **string** |  | [default to undefined]
**created_time** | **string** |  | [optional] [default to undefined]
**creator** | **number** |  | [optional] [default to undefined]
**max_tool_count** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { CncInfoSerializer } from './api';

const instance: CncInfoSerializer = {
    name,
    zone,
    terminal,
    model,
    schedule_enable,
    tool_lib,
    state,
    created_time,
    creator,
    max_tool_count,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
