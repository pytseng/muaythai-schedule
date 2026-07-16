"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "dark",
    primary: {
      main: "#0A84FF",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#30D158",
      contrastText: "#000000",
    },
    background: {
      default: "#000000",
      paper: "#2C2C2E",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "rgba(235, 235, 245, 0.7)",
    },
    success: { main: "#30D158" },
    warning: { main: "#FF9F0A" },
    error: { main: "#FF453A" },
    divider: "rgba(84, 84, 88, 0.65)",
  },
  typography: {
    fontFamily: [
      "var(--font-ios)",
      "-apple-system",
      "BlinkMacSystemFont",
      '"SF Pro Text"',
      '"SF Pro Display"',
      "system-ui",
      "sans-serif",
    ].join(","),
    h1: {
      fontSize: "34px",
      fontWeight: 700,
      lineHeight: "41px",
      letterSpacing: "0.4px",
    },
    h2: {
      fontSize: "22px",
      fontWeight: 700,
      lineHeight: "28px",
      letterSpacing: "-0.26px",
    },
    h5: {
      fontSize: "22px",
      fontWeight: 700,
      lineHeight: "28px",
      letterSpacing: "-0.26px",
    },
    h6: {
      fontSize: "17px",
      fontWeight: 600,
      lineHeight: "22px",
    },
    body2: {
      fontSize: "12px",
      lineHeight: "16px",
    },
    caption: {
      fontSize: "12px",
      lineHeight: "14px",
      color: "rgba(235, 235, 245, 0.7)",
    },
    button: { fontWeight: 600, textTransform: "none" as const },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 12,
          fontSize: "17px",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 44,
          minHeight: 44,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize: "11px",
          height: 24,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "none",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: "none",
          backgroundColor: "#2C2C2E",
          borderRadius: "16px 16px 0 0",
        },
      },
    },
  },
});
