import React from "react";
import Box from "@mui/material/Box";

export const MainContent = ({ children }) => {
  return (
    <Box
      sx={{
        boxSizing: "border-box",
        display: "flex",
        flexFlow: "column",
        backgroundColor: (theme) => (theme.palette.mode === "light" ? theme.palette.grey[100] : theme.palette.grey[900]),
        height: 1,
        width: 1,
        p: 1,
      }}
    >
      {children}
    </Box>
  );
};
