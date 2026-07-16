"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { format } from "date-fns";
import EventCard from "@/components/EventCard";
import BottomToolbar from "@/components/ios/BottomToolbar";
import FilterSheet from "@/components/ios/FilterSheet";
import LargeTitle from "@/components/ios/LargeTitle";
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
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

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

  const filtered = useMemo(() => {
    const base = filterEvents(events, {
      timeframe,
      city,
      date: date || null,
    });
    if (!search.trim()) return base;
    const q = search.trim().toLowerCase();
    return base.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.mainCardSummary.toLowerCase().includes(q)
    );
  }, [events, timeframe, city, date, search]);

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "var(--ios-bg-primary)",
        pb: "calc(var(--ios-toolbar-bottom-height) + var(--ios-safe-bottom) + 16px)",
      }}
    >
      <LargeTitle
        title="RingCard"
        subtitle={
          scrapedAt
            ? `±3 months · Last updated ${format(new Date(scrapedAt), "h:mm a")}`
            : `±3 months from ${format(APP_TODAY, "MMM d, yyyy")}`
        }
      />

      <Box sx={{ px: "var(--ios-screen-padding)", pt: 1 }}>
        <Stack spacing="10px">
          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
              <CircularProgress sx={{ color: "var(--ios-accent)" }} />
            </Box>
          )}

          {error && (
            <Box
              sx={{
                p: 2,
                borderRadius: "var(--ios-card-radius)",
                bgcolor: "rgba(255,69,58,0.15)",
                border: "1px solid #FF453A",
              }}
            >
              <Typography sx={{ color: "#FF453A", fontSize: "15px" }}>
                {error}
              </Typography>
            </Box>
          )}

          {!loading && !error && filtered.length === 0 && (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "var(--ios-label-primary)",
                  mb: 0.5,
                }}
              >
                No events match
              </Typography>
              <Typography sx={{ color: "var(--ios-label-secondary)", fontSize: "15px" }}>
                Try another filter or search term.
              </Typography>
            </Box>
          )}

          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </Stack>
      </Box>

      <BottomToolbar
        search={search}
        onSearchChange={setSearch}
        onFilterClick={() => setFilterOpen(true)}
        onRefreshClick={() => loadEvents(true)}
        refreshing={refreshing}
      />

      <FilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        timeframe={timeframe}
        city={city}
        date={date}
        cities={cities}
        onTimeframeChange={setTimeframe}
        onCityChange={setCity}
        onDateChange={setDate}
      />
    </Box>
  );
}
