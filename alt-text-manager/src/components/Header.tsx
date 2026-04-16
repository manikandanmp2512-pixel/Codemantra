import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import UploadIcon from "@mui/icons-material/Upload";
import DownloadIcon from "@mui/icons-material/Download";
import SaveIcon from "@mui/icons-material/Save";

export default function Header() {
  return (
    <AppBar position="static" color="transparent">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" color="primary">
          AI Powered Alternate Text
        </Typography>

        <div>
          <Button variant="outlined">Generate Alt-text</Button>

          <IconButton>
            <SettingsIcon />
          </IconButton>

          <IconButton>
            <UploadIcon />
          </IconButton>

          <IconButton>
            <DownloadIcon />
          </IconButton>

          <IconButton>
            <SaveIcon />
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
}