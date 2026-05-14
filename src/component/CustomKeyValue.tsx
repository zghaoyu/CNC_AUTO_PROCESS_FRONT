import { Autocomplete, Box, Card, Checkbox, IconButton, ListItemText, MenuItem, OutlinedInput, Select, SelectChangeEvent, TextField, Tooltip } from "@mui/material";
import { useMemo, useState } from "react";

export interface FilterOption {
    disabled: boolean;
    text: string;
}

interface CustonKeyValueProps {
    keyText: string,
    value: any,
    error?: boolean;
    handleOnchange?: (e?: any, valeu?: any) => void
    handleOnblur?: (e: any) => void
    handleScrollEnd?: (e: any) => void
    width?: string,
    keyWidth?: number,
    keyColor?: string,
    keyBackgroundColor?: string
    sx?: {}
    type?: string,
    selectOptions?: string[] | FilterOption[]
    disabled?: boolean
    endIcon?: React.ReactNode
    id?: any
    inputType?: any
}

function CustonKeyValue(props: CustonKeyValueProps) {
    const [multiSelects, setMultiSelects] = useState<string[]>([]);

    const selectList = useMemo(() => {
        if (!props.selectOptions) return []
        return props.selectOptions.map(option => {
            if (typeof option === 'string') {
                return option
            } else {
                return option.text
            }
        })
    }, [props.selectOptions])

    return (
        <Card sx={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            boxSizing: "border-box",
            color: props.disabled ? 'gray' : !props.value ? "" : "white",
            background: !props.value ? "#efefef" : "#04346C",
            width: props.width,
            height: "2.2rem",
            ...props.sx
        }}>
            {
                props.keyText === '' ? null : <Box
                    sx={{
                        padding: "0rem 0.5rem",
                        minWidth: `${props.keyWidth}%`,
                        maxWidth: `${props.keyWidth}%`,
                        fontSize: "0.8rem",
                        boxSizing: "border-box",
                        textAlign: "center"
                    }}>
                    {props.keyText}
                </Box>
            }

            {
                props.type === "select" ?
                    // props.selectOptions?.length === 0 ?
                    //     null
                    // :
                    <Select
                        value={props.value}
                        size="small"
                        sx={{
                            "& .MuiOutlinedInput-notchedOutline": {
                                border: "none", // 隐藏边框
                            },
                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                border: "none", // 悬停时隐藏
                            },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                border: "none", // 聚焦时隐藏
                            },
                            "& .MuiSelect-select": {
                                fontSize: "0.85rem", // 确保下拉框字体一致
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "none"
                            },
                            fontSize: "0.85rem", // 直接调整字体大小
                            boxSizing: "border-box",
                            background: "white",
                            minWidth: `${100 - (props.keyWidth || 0)}%`,
                            maxWidth: `${100 - (props.keyWidth || 0)}%`,
                            borderRadius: "0rem",
                            color: props.error ? "red" : "black"
                        }}
                        MenuProps={{
                            PaperProps: {
                                onScroll: props.handleScrollEnd,
                                style: { maxHeight: 300 } // 设置最大高度以启用滚动
                            }
                        }}
                        onChange={props.handleOnchange}
                    >
                        {
                            selectList.map((option: any, index) => {
                                const value = typeof option === 'string' ? option : option.text
                                if (option === undefined) return null
                                return (<MenuItem key={index} value={value} sx={{ fontSize: "0.85rem", color: typeof value === 'string' ? option.disabled ? 'gray' : 'black' : 'black' }}>{value}</MenuItem>)
                            })
                        }
                    </Select>
                    : props.type === "file" ?
                        <label htmlFor={`file-input${props.keyText}`} id={props.id} style={{ width: `${100 - (props.keyWidth || 0)}%`, height: "2.2rem" }} >
                            <Box
                                sx={{
                                    backgroundColor: "white",
                                    width: '100%',
                                    // width: `${props.keyWidth ? 100 - props.keyWidth : 100}%`,
                                    fontSize: "0.85rem",
                                    padding: "0rem 0.8rem",
                                    height: "2.2rem",
                                    lineHeight: "2.2rem",
                                    color: "black",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                }}>
                                <Tooltip placement="top-start" title={props.value}>
                                    {props.value}
                                </Tooltip>
                            </Box>
                            <input disabled={props.disabled} id={`file-input${props.keyText}`} type="file" style={{ display: "none" }} onChange={props.handleOnchange} />
                        </label>
                        :
                        props.type === "multi_select" && props.selectOptions ?
                            props.selectOptions.length === 0 ?
                                null
                                :
                                <Select
                                    multiple
                                    value={multiSelects}
                                    onChange={props.handleOnchange}
                                    renderValue={(selected) => selected.join(', ')}
                                    sx={{
                                        backgroundColor: "white",
                                        borderRadius: "0rem",
                                        width: "100%",
                                        height: "2.2rem",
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
                                        props.selectOptions ? props.selectOptions.map((name) => {
                                            const value = typeof name === 'string' ? name : name.text
                                            return (
                                                <MenuItem key={value} value={value} sx={{ width: "100%", display: "flex", alignItems: "center" }}>
                                                    <Checkbox size="small" checked={multiSelects.includes(value)} sx={{ width: "1rem", height: "1rem" }} />
                                                    {/* <ListItemText primary={name} sx={{ fontSize: "0.85rem" }} /> */}
                                                    <span style={{ fontSize: "0.85rem", marginLeft: "1rem" }}>{value}</span>
                                                </MenuItem>
                                            )
                                        }) : null
                                    }
                                </Select>
                            :
                            props.type === "autocomplete" ?
                                <Autocomplete
                                    disableClearable
                                    popupIcon={null}
                                    freeSolo
                                    sx={{
                                        display: 'inline-block',
                                        width: `${100 - (props.keyWidth || 0)}%`,
                                        border: "none",
                                        padding: "0rem",
                                        '& div': {
                                            padding: "0rem !important"
                                        },
                                        '& input': {
                                            width: `100%`,
                                            minHeight: "2.2rem",
                                            maxHeight: "2.2rem",
                                            bgcolor: 'background.paper',
                                            height: '1.2rem',
                                            fontSize: "0.8rem",
                                            border: "none",
                                            padding: "0rem"
                                        }
                                    }}
                                    options={props.selectOptions as string[]}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            // onChange={props.handleOnchange}
                                            onBlur={props.handleOnblur}
                                            InputProps={{
                                                ...params.InputProps,
                                                sx: {
                                                    height: "2rem",
                                                    width: "100%",
                                                    padding: "0rem",
                                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                        border: 'none',
                                                    },
                                                    '& .MuiOutlinedInput-notchedOutline': {
                                                        border: 'none',
                                                    }
                                                }
                                            }}
                                        />
                                    )}
                                    onChange={props.handleOnchange}
                                    value={props.value}
                                    renderOption={(props, option) => {
                                        const { key, ...optionProps } = props;
                                        return (
                                            <Box
                                                key={key}
                                                component="li"
                                                sx={{ fontSize: "0.8rem" }}
                                                {...optionProps}
                                            >
                                                {props.key}
                                            </Box>
                                        );
                                    }}
                                />
                                :

                                <TextField
                                    value={props.value}
                                    size="small"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            minHeight: "2.2rem",
                                            maxHeight: "2.2rem",

                                            '& fieldset': {
                                                border: 'none', // 去除边框,
                                            },
                                            '&:hover fieldset': {
                                                border: 'none', // 去除悬停时的边框
                                            },
                                            '&.Mui-focused fieldset': {
                                                border: 'none', // 去除聚焦时的边框
                                            },
                                        },
                                        '& .MuiInputBase-root': {
                                            fontSize: '0.85rem', // 调整输入文字字号
                                            color: props.error ? "red" : ""
                                        },
                                        '& .MuiInputLabel-root': {
                                            fontSize: '0.85rem' // 调整标签文字字号
                                        },
                                        background: "white",
                                        width: `${100 - (props.keyWidth || 0)}%`
                                    }}
                                    onChange={props.handleOnchange}
                                    onBlur={props.handleOnblur}
                                    disabled={props.disabled}
                                    error={true}
                                    type={props.inputType}
                                />
            }
            {
                props.endIcon
            }
        </Card>
    )
}

export default CustonKeyValue