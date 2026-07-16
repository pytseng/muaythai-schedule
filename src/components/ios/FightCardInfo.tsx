"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

interface FightCardInfoProps {
  iconSrc: string;
  children: string;
}

export default function FightCardInfo({ iconSrc, children }: FightCardInfoProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "4px", minWidth: 0 }}>
      <Box
        sx={{
          position: "relative",
          width: 12,
          height: 12,
          flexShrink: 0,
        }}
      >
        <Image src={iconSrc} alt="" fill sizes="12px" style={{ objectFit: "contain" }} />
      </Box>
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
