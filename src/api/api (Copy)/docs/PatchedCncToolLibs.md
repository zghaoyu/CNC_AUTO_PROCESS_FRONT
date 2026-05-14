# PatchedCncToolLibs


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | 刀具库ID（更新时必须传入） | [optional] [default to undefined]
**name** | **string** | 刀具库名称，全局唯一 | [optional] [default to undefined]
**creator** | **number** |  | [optional] [default to undefined]
**max_location** | **number** |  | [optional] [default to undefined]
**sample_lib_id** | **number** | 可选：样例刀具库ID，创建时将其中所有刀具关联复制到新库 | [optional] [default to undefined]

## Example

```typescript
import { PatchedCncToolLibs } from './api';

const instance: PatchedCncToolLibs = {
    id,
    name,
    creator,
    max_location,
    sample_lib_id,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
