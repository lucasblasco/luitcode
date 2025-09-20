import React from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const primary = "#237A4D";
const secondary = "#2D3833";
const light = "#ffffff";

const theme = createTheme({
  palette: {
    primary: {
      main: primary,
    },
    secondary: {
      main: primary,
    },
  },

  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          color: secondary,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        paper: {
          backgroundColor: primary,
          color: light,
        },
      },
    },
  },
});

export const Style = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
