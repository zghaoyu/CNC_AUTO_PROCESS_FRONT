import { Box, Card, Popover, Typography } from "@mui/material";
import CustomSearch from "./CustomSearch";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useState } from "react";

export interface CustomSearchWithSelectOption {
    text: string,
    value: any
}

interface CustomSearchWithSelect {
    startElement?: React.ReactNode,
    selectOptions?: CustomSearchWithSelectOption[],
    selectWidth?: string
    sx?: {}
}

function CustomSearchWithSelect(props: CustomSearchWithSelect) {
    const [selectMode, setSelectMode] = useState<boolean>(false)
    const [selectOption, setSelectOption] = useState<string>(props.selectOptions ? props.selectOptions[0].text : "")
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

    const handleClickSelect = (event: React.MouseEvent<HTMLButtonElement>) => {
        setSelectMode(true)
        setAnchorEl(event.currentTarget);
    }

    const handleClose = () => {
        setSelectMode(false)
        setAnchorEl(null)
    }

    const handleSelectOption = (text: string) => {
        setSelectOption(text)
        handleClose()
    }

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;

    return (
        <Box sx={{ display: "flex", alignItems: "Center", ...props.sx }}>
            <Card sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                <Box
                    onClick={(e) => { handleClickSelect(e as any) }}
                    sx={{
                        minWidth: props.selectWidth,
                        fontSize: "0.95rem",
                        padding: "0rem 1rem",
                        background: "#efefef",
                        height: "2.5rem",
                        lineHeight: "2.5rem",
                        position: "relative"
                    }}>
                    {
                        props.startElement ? props.startElement : <span>{selectOption}</span>
                    }
                    {
                        props.startElement ? null : selectMode ?
                            <KeyboardArrowDownIcon color="primary" sx={{ fontSize: "1rem", ml: "0.5rem", position: "absolute", right: 5, top: 12, display: "inline" }} />
                            :
                            <KeyboardArrowRightIcon color="primary" sx={{ fontSize: "1rem", ml: "0.5rem", position: "absolute", right: 5, top: 12, display: "inline" }} />
                    }
                </Box>
                {
                    props.selectOptions ?
                        <Popover
                            id={id}
                            open={open}
                            anchorEl={anchorEl}
                            onClose={handleClose}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                        >
                            {
                                props.selectOptions.map((item, index) => {
                                    return (
                                        <Typography sx={{ p: 2 }} onClick={() => { handleSelectOption(item.text) }} >{item.text}</Typography>
                                    )
                                })
                            }
                        </Popover>
                        :
                        null
                }
                <CustomSearch sx={{ width: "100%" }} />
            </Card>
        </Box>
    )
}

export default CustomSearchWithSelect