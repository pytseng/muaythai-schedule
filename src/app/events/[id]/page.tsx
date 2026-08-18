"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AppBar,
  Avatar,
  Box,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { formatEventLong } from "@/lib/event-time";
import BoutCard from "@/components/BoutCard";
import UserMenu from "@/components/UserMenu";
import { ORGANIZATIONS } from "@/lib/events-data";
import type { Event, EventsPayload } from "@/lib/types";

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/events", { cache: "no-store" });
        if (!res.ok) throw new Error("Could not load event");
        const data: EventsPayload = await res.json();
        const found = data.events.find((e) => e.id === params.id) ?? null;
        if (!cancelled) {
          if (!found) setError("Event not found");
          setEvent(found);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Something went wrong");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  const org = event ? ORGANIZATIONS[event.organizationId] : null;
  const sortedBouts = event
    ? [...event.bouts].sort((a, b) => a.order - b.order)
    : [];

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", pb: 6 }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          bgcolor: "rgba(13,13,13,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar sx={{ gap: 1, minHeight: 64 }}>
          <IconButton
            edge="start"
            aria-label="Back to home"
            onClick={() => router.push("/")}
            sx={{
              bgcolor: "rgba(255,255,255,0.06)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 800, flex: 1 }} noWrap>
            Event
          </Typography>
          <UserMenu />
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ pt: 2.5 }}>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress color="primary" />
          </Box>
        )}

        {error && (
          <Box sx={{ textAlign: "center", py: 6 }}>
            <Typography color="error" gutterBottom>
              {error}
            </Typography>
            <IconButton onClick={() => router.push("/")}>
              <ArrowBackIcon />
            </IconButton>
          </Box>
        )}

        {event && org && (
          <Stack spacing={2.5}>
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: org.accent,
                  color: "#0A0A0A",
                  fontWeight: 900,
                  fontSize: "0.9rem",
                }}
              >
                {org.logoInitials}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="overline"
                  sx={{ color: org.accent, fontWeight: 800 }}
                >
                  {org.name}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, lineHeight: 1.15 }}>
                  {event.name}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
              <Chip
                label={event.status.toUpperCase()}
                color={
                  event.status === "live"
                    ? "primary"
                    : event.status === "upcoming"
                      ? "secondary"
                      : "default"
                }
                size="small"
              />
              <Chip
                label={
                  event.cardPending
                    ? "Card TBA"
                    : `${sortedBouts.length} bouts`
                }
                size="small"
                variant="outlined"
              />
            </Stack>

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack spacing={1.25}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <CalendarMonthIcon sx={{ color: "primary.main" }} />
                  <Typography>{formatEventLong(event.startTime)}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
                  <LocationOnIcon sx={{ color: "secondary.main", mt: 0.2 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>{event.venue}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {event.city}, {event.country}
                    </Typography>
                  </Box>
                </Stack>
                {event.sourceUrls[0] && (
                  <Typography
                    component="a"
                    href={event.sourceUrls[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="body2"
                    sx={{ color: "primary.main", textDecoration: "underline" }}
                  >
                    Verify source
                  </Typography>
                )}
              </Stack>
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 900 }}>
              Card
            </Typography>

            {event.cardPending || sortedBouts.length === 0 ? (
              <Box
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  border: "1px dashed",
                  borderColor: "divider",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
                  Official card not published yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Date and venue are confirmed. We will not invent matchups or
                  brackets — check back after the promotion posts the card.
                </Typography>
              </Box>
            ) : (
              <Stack spacing={1.5}>
                {sortedBouts.map((bout) => (
                  <BoutCard key={bout.id} bout={bout} />
                ))}
              </Stack>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
