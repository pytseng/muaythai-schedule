"use client";

import { Box, Typography } from "@mui/material";

interface LargeTitleProps {
  title: string;
  subtitle?: string;
}

export default function LargeTitle({ title, subtitle }: LargeTitleProps) {
  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        pt: "max(12px, env(safe-area-inset-top))",
        pb: 1,
        px: "var(--ios-screen-padding)",
        background:
          "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.85) 70%, rgba(0,0,0,0) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <Typography
        component="h1"
        sx={{
          fontSize: "var(--ios-large-title-size)",
          fontWeight: 700,
          lineHeight: "var(--ios-large-title-lh)",
          letterSpacing: "var(--ios-large-title-tracking)",
          color: "var(--ios-label-vibrant-primary)",
          m: 0,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          sx={{
            mt: 0.5,
            fontSize: "var(--ios-caption1-size)",
            lineHeight: "var(--ios-caption1-lh)",
            color: "var(--ios-label-secondary)",
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
