import * as React from 'react';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export enum CustomPaginationPosition {
  left = "left",
  right = "right"
}

export interface CustomPaginationProps {
  page: number
  count: number
  onChange: (page: number) => void
  position?: CustomPaginationPosition
  sx?: {}
}

export default function CustomPagination(props: CustomPaginationProps) {
  const [page, setPage] = React.useState(1);
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    props.onChange(value)
  };

  React.useEffect(() => {
    setPage(props.page)
  }, [props.page])

  return (
    <Stack spacing={2} sx={{ ...props.sx, display: "flex", alignItems: props.position == "left" ? "flex-start" : "flex-end" }}>
      <Pagination size='small' count={props.count} page={page} onChange={handleChange} />
    </Stack>
  );
}
