import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';

export interface CustomSelectOption {
    value: any,
    text:any
}

interface CustomSelectProps {
    label: string,
    options: CustomSelectOption[],
    value: any,
    handleChange: () => void,
    size?: any,
    sx?: {}
}

export default function CustomSelect(props: CustomSelectProps) {
    const [value, setValue] = React.useState(props.value);

    const handleChange = (event: SelectChangeEvent) => {
        setValue(event.target.value as string);
        props.handleChange()
    };

    return (
        <Box sx={props.sx}>
            <FormControl fullWidth size={props.size} >
                <InputLabel>{props.label}</InputLabel>
                <Select
                    value={value}
                    label={props.label}
                    onChange={handleChange}
                    variant='standard'
                >
                    {
                        props.options.map((item, index) => {
                            return (<MenuItem value={item.value}>{item.text}</MenuItem>)
                        })
                    }
                </Select>
            </FormControl>
        </Box>
    );
}
