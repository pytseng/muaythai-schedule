"use client";

import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import type { TimeframeFilter } from "@/lib/types";

const TIMEFRAMES: { value: TimeframeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "today", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "past", label: "Past" },
];

interface Props {
  timeframe: TimeframeFilter;
  city: string;
  date: string;
  cities: string[];
  onTimeframeChange: (v: TimeframeFilter) => void;
  onCityChange: (v: string) => void;
  onDateChange: (v: string) => void;
}

export default function EventFilters({
  timeframe,
  city,
  date,
  cities,
  onTimeframeChange,
  onCityChange,
  onDateChange,
}: Props) {
  return (
    <Stack spacing={2}>
      <ToggleButtonGroup
        exclusive
        fullWidth
        value={timeframe}
        onChange={(_, v) => v && onTimeframeChange(v)}
        sx={{
          flexWrap: "wrap",
          gap: 0.75,
          "& .MuiToggleButton-root": {
            flex: "1 1 auto",
            minHeight: 44,
            border: "1px solid rgba(255,255,255,0.12) !important",
            borderRadius: "10px !important",
            px: 1,
            fontSize: "0.8rem",
            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "primary.contrastText",
              "&:hover": { bgcolor: "primary.main" },
            },
          },
        }}
      >
        {TIMEFRAMES.map((t) => (
          <ToggleButton key={t.value} value={t.value}>
            {t.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <Stack direction="row" spacing={1.5}>
        <FormControl fullWidth size="small">
          <InputLabel id="city-label">Location</InputLabel>
          <Select
            labelId="city-label"
            label="Location"
            value={city}
            onChange={(e) => onCityChange(e.target.value)}
            sx={{ minHeight: 48 }}
          >
            <MenuItem value="all">All cities</MenuItem>
            {cities.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ minWidth: 150, flex: 1 }}>
          <FormControl fullWidth size="small">
            <InputLabel shrink htmlFor="event-date">
              Date
            </InputLabel>
            <Box
              component="input"
              id="event-date"
              type="date"
              value={date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onDateChange(e.target.value)
              }
              sx={{
                width: "100%",
                minHeight: 48,
                mt: 2.5,
                px: 1.5,
                borderRadius: 2,
                border: "1px solid rgba(255,255,255,0.23)",
                bgcolor: "transparent",
                color: "text.primary",
                fontSize: "0.95rem",
                fontFamily: "inherit",
                colorScheme: "dark",
                outline: "none",
                "&:focus": {
                  borderColor: "primary.main",
                },
              }}
            />
          </FormControl>
        </Box>
      </Stack>
    </Stack>
  );
}
