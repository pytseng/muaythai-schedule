"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "dark",
    primary: {
      main: "#39FF14",
      contrastText: "#0A0A0A",
    },
    secondary: {
      main: "#FF6A00",
      contrastText: "#0A0A0A",
    },
    background: {
      default: "#0D0D0D",
      paper: "#161616",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#B0B0B0",
    },
    success: { main: "#39FF14" },
    warning: { main: "#FF6A00" },
    error: { main: "#FF1744" },
    divider: "rgba(255,255,255,0.08)",
  },
  typography: {
    fontFamily: [
      "var(--font-geist-sans)",
      "Oswald",
      "Arial Black",
      "sans-serif",
    ].join(","),
    h1: { fontWeight: 800, letterSpacing: "-0.02em" },
    h2: { fontWeight: 800, letterSpacing: "-0.02em" },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: "none" as const },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 48,
          borderRadius: 12,
          fontSize: "1rem",
          variants: [
            {
              props: { variant: "contained", color: "primary" },
              style: {
                boxShadow: "0 0 20px rgba(57, 255, 20, 0.25)",
              },
            },
          ],
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 48,
          minHeight: 48,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 700 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid rgba(255,255,255,0.06)",
        },
      },
    },
  },
});
