import { Box, Card, Checkbox, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import AddIcon from "@mui/icons-material/Add"
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';

import { useEffect, useMemo, useState } from "react";

import CustomTables, { TableHeadItem } from "../../component/CustomTables";
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { changeUser, changeUsergroup, setPage, userGroupetup } from "../../features/systemSetup";
import { dateToStringYMD } from "../../utils/date";
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomButton from "../../component/CustomButton";
import CustomPagination from "../../component/CustomPagination";
import CustomDialog, { CustomDialogBtnInfo } from "../../component/CustomDialog";
import { UsergroupSerializer, UserCreate, PatchedUserCreate } from "../../api/api";
import { setTableOperatrRow } from "../../features";

export default function Personnels() {
    const dispatch = useAppDispatch()
    const [userGroupDialog, setUserGroupDialog] = useState<boolean>(false)
    const [addMode, setAddMode] = useState<boolean>(false)
    const [newUserInfo, setNewUserInfo] = useState<any>({ groupName: '', permissions: [] })
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [userGroup, setUsergroup] = useState<string>('')
    const [recordChangedUserGroup, setRecordChangedUserGroup] = useState<string[]>([])
    const [openNewUserDialog, setOpenNewUserDialog] = useState(false)
    const [deleteUserGroupInfo, setDeleteUserGroupInfo] = useState<userGroupetup>()
    const [deleteUserGroupDialog, setDeleteUserGroupDialog] = useState(false)

    const personalSetup = useAppSelector(state => state.systemSetupSlice.personalSetup)
    const usergroup = useAppSelector(state => state.systemSetupSlice.usergroup)
    const permissionList = useAppSelector(state => state.systemSetupSlice.initialPermission)
    const pageInfo = useAppSelector(state => state.systemSetupSlice.pageInfo)
    const tableOperatrRow = useAppSelector(state => state.mainSlice.tableOperatrRow)

    const userGroupOptions = useMemo(() => {
        if (!usergroup || usergroup.length === 0) return []
        return usergroup.map(u => u.name)
    }, [usergroup])

    const permissions = useMemo(() => {
        const p_obj = { ...permissionList }
        const list: any[] = []
        Object.keys(permissionList).forEach((k: any) => {
            p_obj[k].forEach((p: any) => {
                list.push(p)
            })
        })
        return list
    }, [permissionList])

    const handleCloseUserGroupDialog = () => {
        setUserGroupDialog(false)
    }

    const handleEditData = (index: number) => {
        if (tableOperatrRow === null) {
            dispatch(setTableOperatrRow(index))
        } else {
            dispatch(setTableOperatrRow(null))

            const group_info = usergroup.find(u => u.name === personalSetup[index].usergroup_name)
            if (!group_info) return
            const data: PatchedUserCreate = {
                username: personalSetup[index].user_name,
                groups: [group_info.id]
            }

            dispatch({ type: "update_user", payload: data })
        }

    }

    const handleChangeUserPermission = () => {
        const changeed_users: any[] = []
        usergroup.forEach(u => {
            recordChangedUserGroup.forEach(r => {
                if (u.name === r) {
                    changeed_users.push({
                        id: u.id,
                        name: u.name,
                        permissions: u.permissions.map((p_: any) => p_.id)
                    })
                }
            })
        })


        dispatch({ type: "changeUserGroupPermission", payload: changeed_users })
        setUserGroupDialog(false)
    }

    const handleChange = (event: SelectChangeEvent<typeof newUserInfo>) => {
        const {
            target: { value },
        } = event;

        if (value == "All") {

        } else {
            setNewUserInfo((p: any) => {
                const p_ = { ...p }
                p_.permissions = typeof value === 'string' ? value.split(',') : value
                return p_
            })
        }

    };

    const handleChangePermission = (userGroup: any) => (event: SelectChangeEvent<typeof newUserInfo>) => {
        const {
            target: { value },
        } = event;
        let list: any[] = []

        usergroup.forEach((u: any) => {
            const u_p = [...u.permissions]
            const new_value = typeof value === 'string' ? value.split(',') : value
            const l: any[] = []
            new_value.forEach((n: any) => {
                permissions.forEach((u_: any) => {
                    if (n === u_.codename) l.push(u_)
                })
            })

            list.push({ ...u, permissions: u.name === userGroup.name ? l : u_p })
        })

        setRecordChangedUserGroup((p) => {
            const p_ = [...p]
            p_.push(userGroup.name)
            return p_
        })

        dispatch(changeUsergroup(list))
    }

    const handleClickAddUser = () => {
        if (userName === '' || password === '') {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: userName === '' ? '用户名不能为空！' : '密码不能为空！', type: "error" } })
            return
        }

        const f_u_g = usergroup.find(u => u.name === userGroup)

        if (!f_u_g) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: '用户组不能为空！', type: "error" } })
            return
        }

        if (f_u_g) {
            const data: UserCreate = {
                username: userName,
                password: password,
                groups: [f_u_g.id]
            }

            dispatch({ type: "add_user", payload: data })
        }

        setOpenNewUserDialog(false)
    }

    const handleClickAddUserGroup = () => {
        const list: number[] = []
        newUserInfo.permissions.forEach((p: string) => {
            const find_p = permissions.find((p_: any) => p_.codename === p)
            if (find_p) {
                list.push(find_p.id)
            }
        })
        const data: UsergroupSerializer = {
            id: 0,
            name: newUserInfo.groupName,
            permissions: list
        }

        dispatch({ type: "add_usergroups", payload: data })
        setAddMode(false)
        setNewUserInfo({ groupName: '', permissions: [] })
    }

    const handleDeleteUserGroup = (name: string) => {
        dispatch({ type: "deleteUserGroup", payload: name })
    }

    useEffect(() => {
        dispatch({ type: "get_usergroups" })
        dispatch({ type: "getPermissions" })

        return () => {
            dispatch(setPage(1))
        }
    }, [])

    useEffect(() => {
        const searchOption = {
            endTime: dateToStringYMD(new Date()),
            limit: pageInfo.pageLimited,
            page: pageInfo.page,
            startTime: dateToStringYMD(new Date(new Date().getTime() - 30 * 7 * 24 * 60 * 60 * 1000))
        }
        dispatch({ type: "get_users", payload: searchOption })
    }, [pageInfo.page])

    useEffect(() => {
        if (userGroupOptions.length === 0) return
        setUsergroup(userGroupOptions[0])
    }, [userGroupOptions])

    const personnelTableHead: TableHeadItem[] = [
        {
            text: "用户名", deleteConfirm: true
        },
        {
            text: "用户组",
            editable: true,
            editType: 'select',
            editSelectOptions: usergroup.map(u => u.name),
            fn: (item: any) => {
                dispatch(changeUser({ value: item.key.text, old_value: tableOperatrRow, new_value: item.value }))
            }, deleteConfirm: true
        },
        {
            text: "注册时间"
        },
        {
            text: "操作"
        }
    ]

    const pagePersonalSetup = useMemo(() => {
        const list = [...personalSetup]
        return list.map(l => {
            const { id, ...rest } = l
            return rest
        })
    }, [personalSetup])

    const operateInfo = {
        pointer: "操作",
        fn_list: [
            {
                tooltip: "编辑数据",
                fn: handleEditData,
                element: <EditIcon color="primary" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "编辑人员信息"
            },
            {
                tooltip: "删除数据",
                fn: (d: any) => { dispatch({ type: "delete_user", payload: personalSetup[d].user_name }) },
                element: <DeleteIcon color="error" sx={{ fontSize: "1.2rem" }} />,
                dialogTitleText: "删除刀具信息"
            },
        ]
    }

    const userGroupDialogBtns: CustomDialogBtnInfo[] = [
        { text: "确认", handle: () => { handleChangeUserPermission() } },
        { text: "关闭", handle: () => { setUserGroupDialog(false) } },
    ]

    const newUserDialogBtns: CustomDialogBtnInfo[] = [
        { text: "确认", handle: () => { handleClickAddUser() } },
        { text: "关闭", handle: () => { setOpenNewUserDialog(false) } },
    ]

    return (
        <Box sx={{ p: "1rem", height: "100%", boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
                <CustomButton
                    tooltipText={"点击配置用户组信息"}
                    buttonText={"用户组配置"}
                    handle={() => {
                        setUserGroupDialog(true)
                    }}
                    variant={"contained"}
                    size={"small"} />
                <CustomButton
                    tooltipText={"点击添加用户信息"}
                    buttonText={"添加新用户"}
                    handle={() => { setOpenNewUserDialog(true) }}
                    variant={"contained"}
                    size={"small"}
                    sx={{ ml: "1rem" }} />
            </Box>
            <CustomDialog
                dialogTitle={"创建新用户"}
                open={openNewUserDialog}
                handleClose={() => {
                    setOpenNewUserDialog(false)
                }}
                btnInfos={newUserDialogBtns}>
                <Box sx={{ width: "35rem", display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
                    <CustomKeyValue keyText={"用户名"} value={userName} width="80%" keyWidth={30} handleOnchange={(e) => { setUserName(e.target.value) }} />
                    <CustomKeyValue keyText={"密码"} inputType={'password'} value={password} keyWidth={30} width="80%" sx={{ mt: "1rem" }} handleOnchange={(e) => { setPassword(e.target.value) }} />
                    <CustomKeyValue
                        keyText={"用户组"}
                        value={userGroup}
                        sx={{ mt: "1rem" }}
                        keyWidth={30}
                        type="select"
                        width="80%"
                        handleOnchange={(e) => {
                            setUsergroup(e.target.value)
                        }}
                        selectOptions={userGroupOptions} />
                </Box>
            </CustomDialog>
            <CustomDialog
                dialogTitle={"用户组配置"}
                open={userGroupDialog}
                handleClose={handleCloseUserGroupDialog}
                btnInfos={userGroupDialogBtns}>
                <Box sx={{ width: "35rem", fontSize: "0.85rem", mb: "1rem" }}>
                    <Box sx={{ display: "flex", alignItems: "center", border: "1px solid #efefef", fontWeight: "bold" }}>
                        <Box sx={{ width: "20%", textAlign: "center", p: "0.3rem 0rem", borderRight: "1px solid #efefef" }}>用户组</Box>
                        <Box sx={{ width: "60%", textAlign: "center", p: "0.3rem 0rem" }}>权限</Box>
                        <Box sx={{ width: "20%", textAlign: "center", borderLeft: "1px solid #efefef", p: "0.3rem 0rem" }}>操作</Box>
                    </Box>
                    {
                        addMode ?
                            <Box sx={{ display: "flex", alignItems: "center", border: "1px solid #efefef", borderTop: "none" }}>
                                <Box sx={{ width: "20%", textAlign: "center", p: "0.3rem 0rem", borderRight: "1px solid #efefef", height: "1.5rem", lineHeight: "1.5rem" }}>
                                    <input
                                        autoFocus
                                        placeholder="用户组名"
                                        value={newUserInfo.groupName}
                                        onChange={(e) => {
                                            setNewUserInfo((p: any) => {
                                                const p_ = { ...p }
                                                p_.groupName = e.target.value
                                                return p_
                                            })
                                        }}
                                        style={{ width: "80%", boxSizing: "border-box", padding: "0rem 0.5rem", height: "1.5rem", border: "none", textAlign: "center" }} />
                                </Box>
                                <Box sx={{ width: "60%", textAlign: "center", p: "0.3remrem", height: "1.5rem", lineHeight: "1.5rem" }}>
                                    <Select
                                        multiple
                                        value={newUserInfo.permissions}
                                        onChange={handleChange}
                                        renderValue={(selected) => selected.join(', ')}
                                        sx={{
                                            backgroundColor: "white",
                                            borderRadius: "0rem",
                                            width: "100%",
                                            height: "1rem",
                                            padding: "0rem",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                border: 'none',
                                            },
                                            '& .MuiSelect-select': {
                                                fontSize: '0.85rem',
                                            },
                                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                                borderColor: 'rgba(0, 0, 0, 0.23)'
                                            },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                border: "none",
                                                borderColor: 'rgba(0, 0, 0, 0.23)'
                                            }
                                        }}
                                        MenuProps={{
                                            PaperProps: {
                                                style: {
                                                    // width: 250,
                                                    fontSize: "0.5rem"
                                                },
                                            },
                                        }}
                                    >
                                        {
                                            permissions.map((p: any) => (
                                                <MenuItem key={p.id} value={p.codename} sx={{ width: "100%", display: "flex", alignItems: "center" }}>
                                                    <Checkbox size="small" checked={newUserInfo.permissions.includes(p.codename)} sx={{ width: "1rem", height: "1rem" }} />
                                                    <span style={{ fontSize: "0.85rem", marginLeft: "1rem" }}>{p.codename}</span>
                                                </MenuItem>
                                            ))
                                        }
                                    </Select>
                                </Box>
                                <Box sx={{ width: "20%", textAlign: "center", p: "0.3rem 0rem", borderLeft: "1px solid #efefef", height: "1.5rem", lineHeight: "1.5rem" }}>
                                    <CheckIcon sx={{ fontSize: "1rem", color: "green" }} onClick={() => { handleClickAddUserGroup() }} />
                                    <ClearIcon sx={{ fontSize: "1rem", ml: "0.5rem", color: "red" }} onClick={() => {
                                        setAddMode(false)
                                        setNewUserInfo({ groupName: '', permissions: [] })
                                    }} />
                                </Box>
                            </Box>
                            :
                            null
                    }
                    <Box sx={{ maxHeight: "20rem", overflow: "auto", scrollbarWidth: "none" }}>
                        {
                            usergroup.map((u, i) => {
                                return (
                                    <Box key={i} sx={{ display: "flex", alignItems: "center", border: "1px solid #efefef", borderTop: "none" }}>
                                        <Box sx={{ width: "20%", textAlign: "center", p: "0.3rem 0rem", borderRight: "1px solid #efefef", height: "1.5rem", lineHeight: "1.5rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.name}</Box>
                                        <Box sx={{ width: "60%", textAlign: "center", p: "0.3rem 0rem", height: "1.5rem", lineHeight: "1.5rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                            <Select
                                                multiple
                                                value={u.permissions.map((p: any) => p.codename)}
                                                onChange={handleChangePermission(u)}
                                                renderValue={(selected) => selected.join(', ')}
                                                sx={{
                                                    backgroundColor: "white",
                                                    borderRadius: "0rem",
                                                    width: "100%",
                                                    height: "1rem",
                                                    padding: "0rem",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    whiteSpace: "nowrap",
                                                    '& .MuiOutlinedInput-notchedOutline': {
                                                        border: 'none',
                                                    },
                                                    '& .MuiSelect-select': {
                                                        fontSize: '0.85rem',
                                                    },
                                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                                        borderColor: 'rgba(0, 0, 0, 0.23)'
                                                    },
                                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                        border: "none",
                                                        borderColor: 'rgba(0, 0, 0, 0.23)'
                                                    }
                                                }}
                                                MenuProps={{
                                                    PaperProps: {
                                                        style: {
                                                            // width: 250,
                                                            fontSize: "0.5rem"
                                                        },
                                                    },
                                                }}
                                            >
                                                {permissions.map((p: any) => (
                                                    <MenuItem key={p.id} value={p.codename} sx={{ width: "100%", display: "flex", alignItems: "center" }}>
                                                        <Checkbox size="small" checked={u.permissions.map((p: any) => p.codename).includes(p.codename)} sx={{ width: "1rem", height: "1rem" }} />
                                                        <span style={{ fontSize: "0.85rem", marginLeft: "1rem" }}>{p.codename}</span>
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </Box>
                                        <Box sx={{ width: "20%", textAlign: "center", p: "0.3rem 0rem", borderLeft: "1px solid #efefef", height: "1.5rem", lineHeight: "1.5rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                            <DeleteIcon sx={{ fontSize: "1rem", ml: "0.5rem" }} color="error" onClick={() => {
                                                setDeleteUserGroupDialog(true)
                                                setDeleteUserGroupInfo(u)
                                            }} />
                                        </Box>
                                    </Box>
                                )
                            })
                        }
                    </Box>
                    <Box sx={{ border: "1px solid #efefef", borderTop: "none", textAlign: "center", p: "0.2rem 0rem", height: "1.5rem" }}>
                        <AddIcon sx={{ width: "100%", height: "1.5rem" }} onClick={() => { setAddMode(true) }} />
                    </Box>
                </Box>
            </CustomDialog>
            <CustomDialog
                dialogTitle={""}
                open={deleteUserGroupDialog}
                handleClose={() => { setDeleteUserGroupDialog(true) }}
                btnInfos={[
                    {
                        text: "确认", handle: () => {
                            if (deleteUserGroupInfo) handleDeleteUserGroup(deleteUserGroupInfo.name)
                            setDeleteUserGroupDialog(false)
                        }
                    },
                    { text: "取消", handle: () => { setDeleteUserGroupDialog(false) } }
                ]}>
                <Box sx={{ width: "30rem", mt: '1rem' }}>{`是否删除该用户组${deleteUserGroupInfo?.name || ''}？`}</Box>
            </CustomDialog>
            <Card sx={{ mt: "1rem", height: "93.9%", p: "1rem", boxSizing: "border-box" }}>
                <Box sx={{ height: "100%" }}>
                    <Box sx={{ height: "96%" }}>
                        <CustomTables
                            tableHeadInfo={personnelTableHead}
                            tableData={pagePersonalSetup}
                            size={"small"}
                            operateInfo={operateInfo}
                        />
                    </Box>
                    <CustomPagination
                        page={pageInfo.page}
                        count={pageInfo.pageCount}
                        onChange={(page) => { dispatch(setPage(page)) }} />
                </Box>
            </Card>

        </Box>
    )
}