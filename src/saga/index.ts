import { takeLatest } from "redux-saga/effects";
import { getSSE } from "./sse";
import { get_cnc_info, add_cnc_info, delete_cnc_info, update_cnc_info, get_cnc_names, matching_cnc } from "./cnc_info"
import { get_zone_info, add_zone_info, update_zone_info, delete_zone_info } from "./zone_info"
import { add_model_info, get_model_info, delete_model_info, update_model_info } from "./model_info";
import { add_terminal_info, get_terminal_info, update_terminal_info, delete_terminal_info } from "./terminal_info";
import { add_tool_info, get_tools_info, update_tools_info, delete_tool_info, get_tool_libs_info, update_tool_libs_info, add_tool_lib_info, delete_tool_lib_info, get_tools_name } from "./tool_info";
import { add_user, get_users, login, update_user, delete_user } from "./user"
import { add_usergroups, get_usergroups, deleteUserGroup, changeUserGroupPermission } from "./usergroup"
import { get_cnc_programs, add_cnc_program, recover_cnc_program_file, getPrcoesses, deleteFile, downloadFile, get_cnc_program_orderIds, updateFile, check_sub_ids } from "./cnc_program"
import { get_materials, add_materials, delete_material, get_material_id } from "./material"
import { getPermissions } from "./permission"
import { getOrder, add_order, delete_order, getOrderNames, get_unprocess_ids, get_pdf_file, get_allprocess_ids, matchinOrderNames, getMaterialType, getFixturePic } from "./order"
import { get_order_combinations, add_order_combinations, delete_order_combinations, download_combinations_file, update_order_combinations, get_combination_detail, update_combination_seq_id } from "./orderCombination"
import { get_fixtures, get_fixture_types, add_fixture, delete_fixture } from "./fixtrues_info"
import { get_rule, add_rule, update_rule, delete_rule } from "./rule"
import { get_pallet_location, add_pallet_location, delete_pallet_location, update_pallet_location } from "./pallet_location"
import {  get_pallet_info, add_pallet_info, delete_pallet_info, update_pallet_info } from "./pallet_info"
import { get_pallet_queue, assembly_material_fixture, get_assembly_info, update_material_fixture, cancel_assembly_info } from "./pallet_queue"

export interface ResponseGenerator {
  config?: any,
  data?: any,
  headers?: any,
  request?: any,
  status?: number,
  error?: any,
  statusText?: string,
  records?: any,
  pageNum?: any,
  total?: any
}

export interface Action {
  type: string
  payload: any
}

export function* root_saga() {
  yield takeLatest("sse", getSSE)
  yield takeLatest("get_cnc_info", get_cnc_info)
  yield takeLatest("add_cnc_info", add_cnc_info)
  yield takeLatest("delete_cnc_info", delete_cnc_info)
  yield takeLatest("update_cnc_info", update_cnc_info)
  yield takeLatest("get_cnc_names", get_cnc_names)
  yield takeLatest("matching_cnc", matching_cnc)
  yield takeLatest("get_zone_info", get_zone_info)
  yield takeLatest("add_zone_info", add_zone_info)
  yield takeLatest("update_zone_info", update_zone_info)
  yield takeLatest("delete_zone_info", delete_zone_info)
  yield takeLatest("get_model_info", get_model_info)
  yield takeLatest("delete_model_info", delete_model_info)
  yield takeLatest("update_model_info", update_model_info)
  yield takeLatest("add_model_info", add_model_info)
  yield takeLatest("get_terminal_info", get_terminal_info)
  yield takeLatest("update_terminal_info", update_terminal_info)
  yield takeLatest("delete_terminal_info", delete_terminal_info)
  yield takeLatest("add_terminal_info", add_terminal_info)
  yield takeLatest("get_tools_info", get_tools_info)
  yield takeLatest("update_tools_info", update_tools_info)
  yield takeLatest("delete_tool_info", delete_tool_info)
  yield takeLatest("get_tool_libs_info", get_tool_libs_info)
  yield takeLatest("update_tool_libs_info", update_tool_libs_info)
  yield takeLatest("delete_tool_lib_info", delete_tool_lib_info)
  yield takeLatest("get_tools_name", get_tools_name)
  yield takeLatest("add_tool_lib_info", add_tool_lib_info)
  yield takeLatest("add_tool_info", add_tool_info)
  yield takeLatest("add_user", add_user)
  yield takeLatest("get_users", get_users)
  yield takeLatest("login", login)
  yield takeLatest("update_user", update_user)
  yield takeLatest("delete_user", delete_user)
  yield takeLatest("get_usergroups", get_usergroups)
  yield takeLatest("deleteUserGroup", deleteUserGroup)
  yield takeLatest("changeUserGroupPermission", changeUserGroupPermission)
  yield takeLatest("add_usergroups", add_usergroups)
  yield takeLatest("get_cnc_programs", get_cnc_programs)
  yield takeLatest("add_cnc_program", add_cnc_program)
  yield takeLatest("recover_cnc_program_file", recover_cnc_program_file)
  yield takeLatest("getPrcoesses", getPrcoesses)
  yield takeLatest("deleteFile", deleteFile)
  yield takeLatest("downloadFile", downloadFile)
  yield takeLatest("get_cnc_program_orderIds", get_cnc_program_orderIds)
  yield takeLatest("updateFile", updateFile)
  yield takeLatest("check_sub_ids", check_sub_ids)
  yield takeLatest("get_materials", get_materials)
  yield takeLatest("add_materials", add_materials)
  yield takeLatest("delete_material", delete_material)
  yield takeLatest("get_material_id", get_material_id)
  yield takeLatest("getPermissions", getPermissions)
  yield takeLatest("getOrder", getOrder)
  yield takeLatest("getOrderNames", getOrderNames)
  yield takeLatest("get_unprocess_ids", get_unprocess_ids)
  yield takeLatest("get_allprocess_ids", get_allprocess_ids)
  yield takeLatest("matchinOrderNames", matchinOrderNames)
  yield takeLatest("get_material_type", getMaterialType)
  yield takeLatest("get_fixture_pic", getFixturePic)
  yield takeLatest("get_pdf_file", get_pdf_file)
  yield takeLatest("add_order", add_order)
  yield takeLatest("delete_order", delete_order)
  yield takeLatest("get_order_combinations", get_order_combinations)
  yield takeLatest("add_order_combinations", add_order_combinations)
  yield takeLatest("delete_order_combinations", delete_order_combinations)
  yield takeLatest("download_combinations_file", download_combinations_file)
  yield takeLatest("update_order_combinations", update_order_combinations)
  yield takeLatest("get_combination_detail", get_combination_detail)
  yield takeLatest("update_combination_seq_id", update_combination_seq_id)
  yield takeLatest("get_fixtures", get_fixtures)
  yield takeLatest("get_fixture_types", get_fixture_types)
  yield takeLatest("add_fixture", add_fixture)
  yield takeLatest("delete_fixture", delete_fixture)
  yield takeLatest("get_rule", get_rule)
  yield takeLatest("add_rule", add_rule)
  yield takeLatest("update_rule", update_rule)
  yield takeLatest("delete_rule", delete_rule)
  yield takeLatest("get_pallet_location", get_pallet_location)
  yield takeLatest("add_pallet_location", add_pallet_location)
  yield takeLatest("delete_pallet_location", delete_pallet_location)
  yield takeLatest("update_pallet_location", update_pallet_location)
  yield takeLatest("get_pallet_info", get_pallet_info)
  yield takeLatest("delete_pallet_info", delete_pallet_info)
  yield takeLatest("update_pallet_info", update_pallet_info)
  yield takeLatest("add_pallet_info", add_pallet_info)
  yield takeLatest("get_pallet_queue", get_pallet_queue)
  yield takeLatest("assembly_material_fixture", assembly_material_fixture)
  yield takeLatest("update_material_fixture", update_material_fixture)
  yield takeLatest("cancel_assembly_info", cancel_assembly_info)
  yield takeLatest("get_assembly_info", get_assembly_info)
}