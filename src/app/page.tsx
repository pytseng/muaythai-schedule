"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import { format } from "date-fns";
import EventCard from "@/components/EventCard";
import EventFilters from "@/components/EventFilters";
import { filterEvents, uniqueCities, APP_TODAY } from "@/lib/filters";
import type { Event, EventsPayload, TimeframeFilter } from "@/lib/types";

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [scrapedAt, setScrapedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState<TimeframeFilter>("all");
  const [city, setCity] = useState("all");
  const [date, setDate] = useState("");

  const loadEvents = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/events", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to scrape live events");
      const data: EventsPayload = await res.json();
      setEvents(data.events);
      setScrapedAt(data.scrapedAt);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const cities = useMemo(() => uniqueCities(events), [events]);

  const filtered = useMemo(
    () =>
      filterEvents(events, {
        timeframe,
        city,
        date: date || null,
      }),
    [events, timeframe, city, date]
  );

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", pb: 6 }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(13,13,13,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar sx={{ gap: 1, minHeight: 64 }}>
          <SportsMmaIcon sx={{ color: "primary.main", fontSize: 28 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
              RINGCARD
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Muay Thai live schedule
            </Typography>
          </Box>
          <IconButton
            aria-label="Refresh live events"
            onClick={() => loadEvents(true)}
            disabled={refreshing || loading}
            sx={{
              bgcolor: "primary.main",
              color: "primary.contrastText",
              "&:hover": { bgcolor: "primary.main", opacity: 0.9 },
              "&.Mui-disabled": { bgcolor: "rgba(57,255,20,0.3)" },
            }}
          >
            {refreshing ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              <RefreshIcon />
            )}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ pt: 2.5 }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
              Fight nights
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ±3 months from {format(APP_TODAY, "MMM d, yyyy")} · RWS · ONE · venues
            </Typography>
            {scrapedAt && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                Last scrape · {format(new Date(scrapedAt), "h:mm:ss a")}
              </Typography>
            )}
          </Box>

          <EventFilters
            timeframe={timeframe}
            city={city}
            date={date}
            cities={cities}
            onTimeframeChange={setTimeframe}
            onCityChange={setCity}
            onDateChange={setDate}
          />

          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            startIcon={
              refreshing ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <RefreshIcon />
              )
            }
            onClick={() => loadEvents(true)}
            disabled={refreshing || loading}
            sx={{ minHeight: 52 }}
          >
            {refreshing ? "Scraping live cards…" : "Refresh live events"}
          </Button>

          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress color="primary" />
            </Box>
          )}

          {error && (
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: "rgba(255,23,68,0.1)",
                border: "1px solid",
                borderColor: "error.main",
              }}
            >
              <Typography color="error">{error}</Typography>
              <Button onClick={() => loadEvents()} sx={{ mt: 1 }}>
                Retry
              </Button>
            </Box>
          )}

          {!loading && !error && filtered.length === 0 && (
            <Box sx={{ textAlign: "center", py: 6 }}>
              <Typography variant="h6" gutterBottom>
                No events match
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Try another timeframe, city, or clear the date filter.
              </Typography>
              {date && (
                <Button onClick={() => setDate("")} sx={{ mt: 2 }}>
                  Clear date
                </Button>
              )}
            </Box>
          )}

          <Stack spacing={1.5}>
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
