"use client";

import Link from "next/link";
import { Box, Chip, Typography } from "@mui/material";
import Image from "next/image";
import { format, parseISO } from "date-fns";
import FightCardInfo from "@/components/ios/FightCardInfo";
import { ORGANIZATIONS } from "@/lib/events-data";
import { IOS_ASSETS, ORG_LOGOS } from "@/lib/ios-assets";
import type { Event } from "@/lib/types";

function truncateMainCard(text: string, max = 38): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}…`;
}

export default function EventCard({ event }: { event: Event }) {
  const org = ORGANIZATIONS[event.organizationId];
  const start = parseISO(event.startTime);
  const isLive = event.status === "live";
  const logoSrc = ORG_LOGOS[event.organizationId];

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
          src={IOS_ASSETS.eventCardBg}
          alt=""
          fill
          sizes="108px"
          style={{ objectFit: "cover" }}
        />
        <Box
          sx={{
            position: "relative",
            width: 48,
            height: 48,
            borderRadius: "50%",
            overflow: "hidden",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: logoSrc ? "transparent" : org?.accent ?? "#333",
          }}
        >
          {logoSrc ? (
            <Image
              src={logoSrc}
              alt={org?.shortName ?? "Organization"}
              fill
              sizes="48px"
              style={{ objectFit: "contain" }}
            />
          ) : (
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "0.7rem",
                color: "#0A0A0A",
              }}
            >
              {org?.logoInitials ?? "MT"}
            </Typography>
          )}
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
          <FightCardInfo iconSrc={IOS_ASSETS.iconCalendar}>
            {format(start, "EEE, MMM d · h:mm a")}
          </FightCardInfo>
          <FightCardInfo iconSrc={IOS_ASSETS.iconMapPin}>
            {event.venue}
          </FightCardInfo>
          <FightCardInfo iconSrc={IOS_ASSETS.iconMegaphone}>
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
