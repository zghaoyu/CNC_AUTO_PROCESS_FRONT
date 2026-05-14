import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import { Box } from '@mui/material';

export interface CustomSearchItem {
  title: string
}

interface CustomSearchProps {
  border?: boolean,
  data?: CustomSearchItem[]
  labelText?: string
  sx?: {}
  handleOnInputChange?: (v: any) => void
}

export default function CustomSearch(props: CustomSearchProps) {
  const handleOnInputChange = (e: any, v: any) => {
    if (props.handleOnInputChange) props.handleOnInputChange(v)
  }

  return (
    <Stack spacing={2} sx={props.sx}>
      <Autocomplete
        freeSolo
        size='small'
        disableClearable
        options={props.data ? props.data.map((option) => option.title) : []}
        renderInput={(params) => (
          <TextField
            {...params}
            label={props?.labelText}
            slotProps={{
              input: {
                ...params.InputProps,
                type: 'search',
              },
            }}
          />
        )}
        onInputChange={handleOnInputChange}
        sx={props.border ? {} :{
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              border: 'none', // 去除边框
            },
            '&:hover fieldset': {
              border: 'none', // 去除悬停时的边框
            },
            '&.Mui-focused fieldset': {
              border: 'none', // 去除聚焦时的边框
            },
          },
        }}
      />
    </Stack>
  );
}
