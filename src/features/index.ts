import { Breakpoint } from "@mui/material";
import { createSlice } from "@reduxjs/toolkit"

export interface InputError {
    error: boolean;
    information: any;
}

const initInputError: InputError = {
    error: false,
    information: {}
}

export interface CustomMaterialWithListProps {
    list: any[]
}

interface TableDialog {
    open: boolean;
    title: string;
    content: (list?: CustomMaterialWithListProps) => any;
    btns: [];
    data: any;
    size?: Breakpoint;
    conntentWidth?: string;
    max_tool_count?: number
}

interface DeleteDialogInfo {
    open: boolean,
    content: any,
    title: string
}

const initTableDialog: TableDialog = {
    open: false,
    title: "",
    content: (list?: CustomMaterialWithListProps) => null,
    btns: [],
    data: {}
}

const initialDeleteDialogInfo: DeleteDialogInfo = {
    open: false,
    content: undefined,
    title: ""
}

const mianSlice = createSlice({
    name: "main",
    initialState: {
        togoleBar: false,
        openSnackBar: false,
        message: '',
        type: "success",
        inputError: initInputError,
        tableDialog: initTableDialog,
        deleteDialogInfo: initialDeleteDialogInfo,
        tableOperatrRow: null,
        userInfo: null,
        errorMsg: '',
        orderIdErrorInfo: null,
        loading: false
    },
    reducers: {
        setTogolebar: (state, action) => {
            state.togoleBar = action.payload
        },
        setOpenSnackbar: (state, action) => {
            state.openSnackBar = action.payload.open
            state.message = action.payload.message
            state.type = action.payload.type
            state.loading = false
        },
        setInputError: (state, action) => {
            state.inputError = action.payload
        },
        resetInputError: (state) => {
            state.inputError = initInputError
        },
        setTableDialog: (state, action) => {
            state.tableDialog = { ...action.payload }
        },
        setCloseTableDialog: (state) => {
            state.tableDialog.open = false
        },
        setDeleteDialogInfo: (state, action) => {
            state.deleteDialogInfo = action.payload
        },
        setCloseDeleteDialogInfo: (state) => {
            state.deleteDialogInfo.open = false
        },
        setTableOperatrRow: (state, action) => {
            state.tableOperatrRow = action.payload
        },
        setUserInfo: (state, action) => {
            state.userInfo = action.payload
        },
        setErrorMsg: (state, action) => {
            state.errorMsg = action.payload
        },
        setOrderIdErrorInfo: (state, action) => {
            state.orderIdErrorInfo = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        }
    }
})

export const {
    setTogolebar,
    setOpenSnackbar,
    setInputError,
    resetInputError,
    setTableDialog,
    setCloseTableDialog,
    setTableOperatrRow,
    setUserInfo,
    setErrorMsg,
    setDeleteDialogInfo,
    setOrderIdErrorInfo,
    setLoading
} = mianSlice.actions

export default mianSlice.reducer