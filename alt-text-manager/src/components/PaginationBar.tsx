import { Pagination, Box } from "@mui/material";

export default function PaginationBar() {
  return (
    <Box display="flex" justifyContent="center" p={3}>
      <Pagination count={4} color="primary" />
    </Box>
  );
}