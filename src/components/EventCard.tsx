"use client";

import Link from "next/link";
import { Box, Chip, Typography } from "@mui/material";
import Image from "next/image";
import { Calendar, MapPin, Megaphone } from "lucide-react";
import { format, parseISO } from "date-fns";
import FightCardInfo from "@/components/ios/FightCardInfo";
import { ORGANIZATIONS } from "@/lib/events-data";
import { EVENT_THUMBNAILS, getEventLogoSrc } from "@/lib/ios-assets";
import type { Event } from "@/lib/types";

function truncateMainCard(text: string, max = 38): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}…`;
}

export default function EventCard({ event }: { event: Event }) {
  const org = ORGANIZATIONS[event.organizationId];
  const start = parseISO(event.startTime);
  const isLive = event.status === "live";
  const logoSrc = getEventLogoSrc(event);
  const thumbSrc =
    event.imageUrl ?? EVENT_THUMBNAILS[event.id] ?? EVENT_THUMBNAILS.fallback;

  return (
    <Box
      component={Link}
      href={`/events/${event.id}`}
      sx={{
        display: "flex",
        alignItems: "stretch",
        overflow: "hidden",
        borderRadius: "var(--ios-card-radius)",
        bgcolor: "var(--ios-bg-secondary-elevated)",
        textDecoration: "none",
        color: "inherit",
        transition: "transform 0.12s ease",
        "&:active": { transform: "scale(0.98)" },
        ...(isLive && {
          outline: "2px solid var(--ios-accent-green)",
          outlineOffset: 0,
        }),
      }}
    >
      <Box
        sx={{
          position: "relative",
          flexShrink: 0,
          width: 108,
          alignSelf: "stretch",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Image
          src={thumbSrc}
          alt=""
          fill
          sizes="108px"
          style={{ objectFit: "cover" }}
        />
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: 48,
            height: 48,
            borderRadius: "50%",
            overflow: "hidden",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "#000",
            boxShadow: "0 2px 8px rgba(0,0,0,0.45)",
          }}
        >
          <Image
            src={logoSrc}
            alt={org?.shortName ?? "Organization"}
            width={48}
            height={48}
            unoptimized
            style={{ objectFit: "cover", width: 48, height: 48 }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          pl: "12px",
          pr: "16px",
          py: "16px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
          <Typography
            sx={{
              flex: 1,
              fontSize: "var(--ios-title2-size)",
              fontWeight: 700,
              lineHeight: "var(--ios-title2-lh)",
              letterSpacing: "var(--ios-title2-tracking)",
              color: "var(--ios-label-primary)",
              wordBreak: "break-word",
            }}
          >
            {event.name}
          </Typography>
          {isLive && (
            <Chip
              label="LIVE"
              size="small"
              sx={{
                height: 22,
                fontWeight: 700,
                fontSize: "10px",
                bgcolor: "var(--ios-accent-green)",
                color: "#000",
              }}
            />
          )}
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <FightCardInfo icon={Calendar}>
            {format(start, "EEE, MMM d · h:mm a")}
          </FightCardInfo>
          <FightCardInfo icon={MapPin}>{event.venue}</FightCardInfo>
          <FightCardInfo icon={Megaphone}>
            {event.cardPending
              ? "Fight card TBA"
              : truncateMainCard(event.mainCardSummary)}
          </FightCardInfo>
        </Box>

        <Typography
          sx={{
            fontSize: "var(--ios-caption1-size)",
            lineHeight: "var(--ios-caption1-tight-lh)",
            color: "var(--ios-label-secondary)",
          }}
        >
          {event.cardPending
            ? "Date confirmed · bouts not published"
            : `${event.bouts.length} Bouts`}
        </Typography>
      </Box>
    </Box>
  );
}
