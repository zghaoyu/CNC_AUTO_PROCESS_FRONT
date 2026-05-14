# PatchedCncProgramSerializer

基于 ModelSerializer 的 CNC 程序序列化器

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [optional] [default to undefined]
**order_id** | **string** |  | [optional] [default to undefined]
**process_id** | **string** |  | [optional] [default to undefined]
**drawing_id** | **string** |  | [optional] [default to undefined]
**sub_id** | **number** |  | [optional] [default to undefined]
**program_file** | **string** | 上传的程序文件 | [optional] [default to undefined]
**file_path** | **string** |  | [optional] [default to undefined]
**file_name** | **string** |  | [optional] [default to undefined]
**tool_list_file** | **string** | 上传的刀单文件 | [optional] [default to undefined]
**tool_list_file_path** | **string** |  | [optional] [default to undefined]
**cycle_time** | **number** |  | [optional] [default to undefined]
**create_time** | **string** |  | [optional] [default to undefined]
**creator** | **number** |  | [optional] [default to undefined]
**raw_drawing_id** | **string** |  | [optional] [default to undefined]
**tool_inf_file** | **string** | 上传的刀具inf文件 | [optional] [default to undefined]

## Example

```typescript
import { PatchedCncProgramSerializer } from './api';

const instance: PatchedCncProgramSerializer = {
    id,
    order_id,
    process_id,
    drawing_id,
    sub_id,
    program_file,
    file_path,
    file_name,
    tool_list_file,
    tool_list_file_path,
    cycle_time,
    create_time,
    creator,
    raw_drawing_id,
    tool_inf_file,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
