"use client";

import { Box, Typography } from "@mui/material";
import type { LucideIcon } from "lucide-react";

interface FightCardInfoProps {
  icon: LucideIcon;
  children: string;
}

export default function FightCardInfo({ icon: Icon, children }: FightCardInfoProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "4px", minWidth: 0 }}>
      <Icon
        size={12}
        strokeWidth={2}
        aria-hidden
        style={{ flexShrink: 0, color: "var(--ios-label-secondary)" }}
      />
      <Typography
        sx={{
          fontSize: "var(--ios-caption1-size)",
          lineHeight: "var(--ios-caption1-lh)",
          color: "var(--ios-label-primary)",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}
