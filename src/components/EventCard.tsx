"use client";

import Link from "next/link";
import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import { format, parseISO } from "date-fns";
import { ORGANIZATIONS } from "@/lib/events-data";
import type { Event } from "@/lib/types";

export default function EventCard({ event }: { event: Event }) {
  const org = ORGANIZATIONS[event.organizationId];
  const start = parseISO(event.startTime);
  const isLive = event.status === "live";
  const isPast = event.status === "completed";

  return (
    <Card
      sx={{
        bgcolor: "background.paper",
        transition: "transform 0.15s ease, border-color 0.15s ease",
        borderColor: isLive ? "primary.main" : "divider",
        "&:active": { transform: "scale(0.98)" },
      }}
    >
      <CardActionArea
        component={Link}
        href={`/events/${event.id}`}
        sx={{ minHeight: 120 }}
      >
        <CardContent sx={{ p: 2 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
            <Avatar
              sx={{
                width: 52,
                height: 52,
                bgcolor: org?.accent ?? "#333",
                color: "#0A0A0A",
                fontWeight: 900,
                fontSize: "0.75rem",
                flexShrink: 0,
              }}
            >
              {org?.logoInitials ?? "MT"}
            </Avatar>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mb: 0.5 }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: org?.accent, lineHeight: 1, fontWeight: 800 }}
                >
                  {org?.shortName}
                </Typography>
                {isLive && (
                  <Chip
                    label="LIVE"
                    size="small"
                    color="primary"
                    sx={{ height: 22, fontWeight: 900 }}
                  />
                )}
                {isPast && (
                  <Chip
                    label="RESULT"
                    size="small"
                    variant="outlined"
                    sx={{ height: 22 }}
                  />
                )}
              </Stack>

              <Typography
                variant="h6"
                sx={{
                  fontSize: "1.05rem",
                  lineHeight: 1.25,
                  mb: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {event.name}
              </Typography>

              <Stack spacing={0.5}>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <CalendarMonthIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                  <Typography variant="body2" color="text.secondary">
                    {format(start, "EEE, MMM d · h:mm a")}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <LocationOnIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {event.venue} · {event.city}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <SportsMmaIcon sx={{ fontSize: 16, color: "secondary.main" }} />
                  <Typography
                    variant="body2"
                    sx={{ color: "secondary.main", fontWeight: 600 }}
                    noWrap
                  >
                    {event.cardPending
                      ? "Fight card TBA"
                      : event.mainCardSummary}
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  {event.cardPending
                    ? "Date confirmed · bouts not published"
                    : `${event.bouts.length} bouts`}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
