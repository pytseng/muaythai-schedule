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
  bg: string;
  color: string;
} {
  switch (bout.result) {
    case "pending":
      return {
        text: "Pending",
        bg: "var(--ios-fill-tertiary)",
        color: "var(--ios-label-primary)",
      };
    case "red_win":
    case "blue_win":
      return {
        text: bout.resultDetail || bout.method?.toUpperCase() || "WIN",
        bg: "var(--ios-accent-green)",
        color: "#000",
      };
    case "draw":
      return {
        text: "Draw",
        bg: "var(--ios-fill-tertiary)",
        color: "var(--ios-label-primary)",
      };
    case "nc":
      return {
        text: "No Contest",
        bg: "var(--ios-fill-tertiary)",
        color: "var(--ios-label-primary)",
      };
    default:
      return {
        text: "Pending",
        bg: "var(--ios-fill-tertiary)",
        color: "var(--ios-label-primary)",
      };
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
      spacing={0.75}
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
          border: won ? "2px solid var(--ios-accent-green)" : "2px solid transparent",
        }}
      />
      <Typography
        sx={{
          fontWeight: 700,
          textAlign: align,
          lineHeight: 1.2,
          fontSize: "15px",
          color: "var(--ios-label-primary)",
        }}
      >
        {name}
      </Typography>
      <Typography
        sx={{
          fontSize: "12px",
          color: "var(--ios-label-secondary)",
        }}
      >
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
        borderRadius: "var(--ios-card-radius)",
        bgcolor: "var(--ios-bg-secondary-elevated)",
        ...(bout.isMainEvent && {
          outline: "1px solid var(--ios-accent-orange)",
        }),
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
        <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
          {bout.cardSection && (
            <Chip
              label={bout.cardSection}
              size="small"
              sx={{ bgcolor: "var(--ios-fill-tertiary)", color: "var(--ios-label-primary)" }}
            />
          )}
          {bout.isMainEvent && (
            <Chip
              label="MAIN"
              size="small"
              sx={{ bgcolor: "var(--ios-accent-orange)", color: "#000", fontWeight: 700 }}
            />
          )}
          {bout.isCoMain && (
            <Chip
              label="CO-MAIN"
              size="small"
              sx={{ bgcolor: "var(--ios-fill-tertiary)", color: "var(--ios-label-primary)" }}
            />
          )}
          <Chip
            label={bout.discipline}
            size="small"
            sx={{ bgcolor: "var(--ios-fill-tertiary)", color: "var(--ios-label-primary)" }}
          />
        </Stack>
        <Chip
          label={result.text}
          size="small"
          sx={{ bgcolor: result.bg, color: result.color, fontWeight: 700 }}
        />
      </Stack>

      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <FighterSide
          name={bout.red.name}
          country={bout.red.country}
          imageUrl={bout.red.imageUrl}
          align="left"
          won={redWon}
        />

        <Stack spacing={0.25} sx={{ px: 0.5, alignItems: "center" }}>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "17px",
              color: "var(--ios-label-secondary)",
              letterSpacing: 1,
            }}
          >
            VS
          </Typography>
          <Typography sx={{ fontSize: "11px", color: "var(--ios-label-tertiary)" }}>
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
          <Divider sx={{ my: 1.5, borderColor: "var(--ios-separator)" }} />
          <Typography
            sx={{
              textAlign: "center",
              fontSize: "13px",
              color: "var(--ios-label-secondary)",
            }}
          >
            Winner:{" "}
            <Box
              component="span"
              sx={{ color: "var(--ios-accent-green)", fontWeight: 700 }}
            >
              {redWon ? bout.red.name : bout.blue.name}
            </Box>
          </Typography>
        </>
      )}
    </Box>
  );
}
