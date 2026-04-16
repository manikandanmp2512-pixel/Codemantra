import { Box, FormControl, Select, MenuItem } from "@mui/material";

export default function Filters() {
  return (
    <Box display="flex" gap={3} p={2}>
      <FormControl>
        <Select defaultValue="all">
          <MenuItem value="all">Show All Images (4)</MenuItem>
          <MenuItem value="blank">Blank (1)</MenuItem>
          <MenuItem value="generated">Generated (2)</MenuItem>
        </Select>
      </FormControl>

      <FormControl>
        <Select defaultValue="types">
          <MenuItem value="types">All Types (4)</MenuItem>
          <MenuItem value="illustration">Illustration</MenuItem>
          <MenuItem value="diagram">Diagram</MenuItem>
        </Select>
      </FormControl>

      <FormControl>
        <Select defaultValue="complexity">
          <MenuItem value="complexity">All Complexities (4)</MenuItem>
          <MenuItem value="simple">Simple</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="complex">Complex</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}