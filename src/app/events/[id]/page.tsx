"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Chip,
  CircularProgress,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { Calendar, ChevronLeft, MapPin, Megaphone } from "lucide-react";
import { format, parseISO } from "date-fns";
import BoutCard from "@/components/BoutCard";
import FightCardInfo from "@/components/ios/FightCardInfo";
import { ORGANIZATIONS } from "@/lib/events-data";
import { getEventLogoSrc } from "@/lib/ios-assets";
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
  const logoSrc = event ? getEventLogoSrc(event) : undefined;
  const sortedBouts = event
    ? [...event.bouts].sort((a, b) => a.order - b.order)
    : [];

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "var(--ios-bg-primary)",
        pb: "calc(16px + var(--ios-safe-bottom))",
      }}
    >
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: "var(--ios-screen-padding)",
          pt: "max(8px, env(safe-area-inset-top))",
          pb: 1,
          minHeight: 44,
          background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <IconButton
          aria-label="Back"
          onClick={() => router.push("/")}
          sx={{
            color: "var(--ios-accent)",
            ml: -1,
            minWidth: 44,
            minHeight: 44,
          }}
        >
          <ChevronLeft size={22} strokeWidth={2} />
        </IconButton>
        <Typography
          sx={{
            flex: 1,
            fontSize: "17px",
            fontWeight: 600,
            color: "var(--ios-label-primary)",
            textAlign: "center",
            mr: 5,
          }}
          noWrap
        >
          Event
        </Typography>
      </Box>

      <Box sx={{ px: "var(--ios-screen-padding)", pt: 1 }}>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: "var(--ios-accent)" }} />
          </Box>
        )}

        {error && (
          <Box sx={{ textAlign: "center", py: 6 }}>
            <Typography sx={{ color: "#FF453A", mb: 1 }}>{error}</Typography>
            <IconButton onClick={() => router.push("/")} sx={{ color: "var(--ios-accent)" }}>
              <ChevronLeft size={22} strokeWidth={2} />
            </IconButton>
          </Box>
        )}

        {event && org && (
          <Stack spacing={2.5}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                borderRadius: "var(--ios-card-radius)",
                bgcolor: "var(--ios-bg-secondary-elevated)",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#000",
                }}
              >
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt={org.shortName}
                    width={56}
                    height={56}
                    unoptimized
                    style={{ objectFit: "cover", width: 56, height: 56 }}
                  />
                ) : (
                  <Typography sx={{ fontWeight: 800, fontSize: "0.75rem", color: org.accent }}>
                    {org.logoInitials}
                  </Typography>
                )}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--ios-label-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {org.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "var(--ios-title2-size)",
                    fontWeight: 700,
                    lineHeight: "var(--ios-title2-lh)",
                    color: "var(--ios-label-primary)",
                  }}
                >
                  {event.name}
                </Typography>
              </Box>
            </Box>

            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
              <Chip
                label={event.status.toUpperCase()}
                size="small"
                sx={{
                  bgcolor:
                    event.status === "live"
                      ? "var(--ios-accent-green)"
                      : event.status === "upcoming"
                        ? "var(--ios-accent)"
                        : "var(--ios-fill-tertiary)",
                  color: event.status === "completed" ? "var(--ios-label-primary)" : "#000",
                  fontWeight: 700,
                }}
              />
              <Chip
                label={
                  event.cardPending
                    ? "Card TBA"
                    : `${sortedBouts.length} bouts`
                }
                size="small"
                sx={{
                  bgcolor: "var(--ios-fill-tertiary)",
                  color: "var(--ios-label-primary)",
                  fontWeight: 600,
                }}
              />
            </Stack>

            <Box
              sx={{
                p: 2,
                borderRadius: "var(--ios-card-radius)",
                bgcolor: "var(--ios-bg-secondary-elevated)",
              }}
            >
              <Stack spacing={1.25}>
                <FightCardInfo icon={Calendar}>
                  {format(parseISO(event.startTime), "EEEE, MMM d, yyyy · h:mm a")}
                </FightCardInfo>
                <FightCardInfo icon={MapPin}>
                  {`${event.venue} · ${event.city}, ${event.country}`}
                </FightCardInfo>
                {!event.cardPending && (
                  <FightCardInfo icon={Megaphone}>
                    {event.mainCardSummary}
                  </FightCardInfo>
                )}
                {event.sourceUrls[0] && (
                  <Typography
                    component="a"
                    href={event.sourceUrls[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: "block",
                      mt: 0.5,
                      fontSize: "15px",
                      color: "var(--ios-accent)",
                    }}
                  >
                    Verify source
                  </Typography>
                )}
              </Stack>
            </Box>

            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
                color: "var(--ios-label-primary)",
              }}
            >
              Fight card
            </Typography>

            {event.cardPending || sortedBouts.length === 0 ? (
              <Box
                sx={{
                  p: 3,
                  borderRadius: "var(--ios-card-radius)",
                  bgcolor: "var(--ios-bg-secondary-elevated)",
                  border: "1px dashed var(--ios-separator)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ fontWeight: 700, mb: 0.5, fontSize: "17px" }}>
                  Official fight card not published yet
                </Typography>
                <Typography sx={{ color: "var(--ios-label-secondary)", fontSize: "15px" }}>
                  Date and venue are confirmed. Check back after the promotion posts the card.
                </Typography>
              </Box>
            ) : (
              <Stack spacing="10px">
                {sortedBouts.map((bout) => (
                  <BoutCard key={bout.id} bout={bout} />
                ))}
              </Stack>
            )}
          </Stack>
        )}
      </Box>
    </Box>
  );
}
