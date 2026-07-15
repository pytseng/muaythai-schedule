"use client";

import {
  Avatar,
  Box,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import type { Bout } from "@/lib/types";

function resultLabel(bout: Bout): {
  text: string;
  color: "default" | "primary" | "secondary" | "success" | "warning" | "error";
} {
  switch (bout.result) {
    case "pending":
      return { text: "Pending", color: "warning" };
    case "red_win":
      return {
        text: bout.resultDetail || bout.method?.toUpperCase() || "WIN",
        color: "success",
      };
    case "blue_win":
      return {
        text: bout.resultDetail || bout.method?.toUpperCase() || "WIN",
        color: "success",
      };
    case "draw":
      return { text: "Draw", color: "default" };
    case "nc":
      return { text: "No Contest", color: "default" };
    default:
      return { text: "Pending", color: "warning" };
  }
}

function FighterSide({
  name,
  country,
  imageUrl,
  align,
  won,
}: {
  name: string;
  country: string;
  imageUrl?: string;
  align: "left" | "right";
  won?: boolean;
}) {
  return (
    <Stack
      spacing={1}
      sx={{
        flex: 1,
        minWidth: 0,
        alignItems: align === "left" ? "flex-start" : "flex-end",
      }}
    >
      <Avatar
        src={imageUrl}
        alt={name}
        sx={{
          width: 64,
          height: 64,
          border: won ? "2px solid" : "2px solid transparent",
          borderColor: won ? "primary.main" : "transparent",
          boxShadow: won ? "0 0 12px rgba(57,255,20,0.35)" : "none",
        }}
      />
      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 800,
          textAlign: align,
          lineHeight: 1.2,
          fontSize: "0.9rem",
        }}
      >
        {name}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {country}
      </Typography>
    </Stack>
  );
}

export default function BoutCard({ bout }: { bout: Bout }) {
  const result = resultLabel(bout);
  const redWon = bout.result === "red_win";
  const blueWon = bout.result === "blue_win";

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 3,
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: bout.isMainEvent ? "secondary.main" : "divider",
        boxShadow: bout.isMainEvent
          ? "0 0 24px rgba(255,106,0,0.12)"
          : "none",
      }}
    >
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1.5,
          gap: 1,
        }}
      >
        <Stack
          direction="row"
          spacing={0.75}
          useFlexGap
          sx={{ flexWrap: "wrap" }}
        >
          {bout.cardSection && (
            <Chip label={bout.cardSection} size="small" variant="outlined" />
          )}
          {bout.isMainEvent && (
            <Chip label="MAIN" size="small" color="secondary" />
          )}
          {bout.isCoMain && (
            <Chip
              label="CO-MAIN"
              size="small"
              variant="outlined"
              color="secondary"
            />
          )}
          <Chip label={bout.discipline} size="small" variant="outlined" />
          <Chip label={bout.weightClass} size="small" variant="outlined" />
        </Stack>
        <Chip label={result.text} size="small" color={result.color} />
      </Stack>

      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <FighterSide
          name={bout.red.name}
          country={bout.red.country}
          imageUrl={bout.red.imageUrl}
          align="left"
          won={redWon}
        />

        <Stack spacing={0.5} sx={{ px: 0.5, alignItems: "center" }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 900, color: "primary.main", letterSpacing: 2 }}
          >
            VS
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {bout.rounds}R
          </Typography>
        </Stack>

        <FighterSide
          name={bout.blue.name}
          country={bout.blue.country}
          imageUrl={bout.blue.imageUrl}
          align="right"
          won={blueWon}
        />
      </Stack>

      {(redWon || blueWon) && (
        <>
          <Divider sx={{ my: 1.5 }} />
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            Winner:{" "}
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: 700 }}
            >
              {redWon ? bout.red.name : bout.blue.name}
            </Box>
          </Typography>
        </>
      )}

      {bout.sourceUrls[0] && (
        <Typography
          component="a"
          href={bout.sourceUrls[0]}
          target="_blank"
          rel="noopener noreferrer"
          variant="caption"
          sx={{
            display: "block",
            mt: 1.5,
            color: "text.secondary",
            textDecoration: "underline",
            textUnderlineOffset: 2,
          }}
        >
          Source
        </Typography>
      )}
    </Box>
  );
}
