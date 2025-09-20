import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";

export function NavBar() {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }}>
          AccountingAPP
        </Typography>
        <IconButton color="primary"></IconButton>
      </Toolbar>
    </AppBar>
  );
}
