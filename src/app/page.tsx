"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import { format } from "date-fns";
import EventCard from "@/components/EventCard";
import EventFilters from "@/components/EventFilters";
import UserMenu from "@/components/UserMenu";
import { filterEvents, getAppToday, uniqueCities } from "@/lib/filters";
import type { Event, EventsPayload, Sport, TimeframeFilter } from "@/lib/types";

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [scrapedAt, setScrapedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState<TimeframeFilter>("all");
  const [city, setCity] = useState("all");
  const [date, setDate] = useState("");
  const [sports, setSports] = useState<Sport[]>([]);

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
        sports,
      }),
    [events, timeframe, city, date, sports]
  );

  const anyFilterActive =
    timeframe !== "all" || sports.length > 0 || city !== "all" || !!date;

  const resetFilters = useCallback(() => {
    setTimeframe("all");
    setCity("all");
    setDate("");
    setSports([]);
  }, []);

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
          <SportsMmaIcon sx={{ color: "primary.main", fontSize: 28 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
              RINGCARD
            </Typography>
          </Box>
          <UserMenu />
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ pt: 2.5 }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
              Fight nights & tournaments
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ±3 months from {format(getAppToday(), "MMM d, yyyy")} · Muay Thai · BJJ · MMA · Boxing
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
            sports={sports}
            cities={cities}
            onTimeframeChange={setTimeframe}
            onCityChange={setCity}
            onDateChange={setDate}
            onSportsChange={setSports}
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
                Try another timeframe, sport, city, or date.
              </Typography>
              {anyFilterActive && (
                <Button onClick={resetFilters} sx={{ mt: 2 }}>
                  Reset filters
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
