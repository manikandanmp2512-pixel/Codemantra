import { TextField, Box, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

interface Props {
  value: string;
}

export default function AltTextEditor({ value }: Props) {
  return (
    <Box display="flex" alignItems="center">
      <TextField
        fullWidth
        multiline
        rows={2}
        defaultValue={value}
        variant="outlined"
      />

      <IconButton>
        <EditIcon />
      </IconButton>
    </Box>
  );
}