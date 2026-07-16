"use client";

import {
  Box,
  Button,
  Dialog,
  Fade,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import { forwardRef } from "react";
import type { TimeframeFilter } from "@/lib/types";

const TIMEFRAMES: { value: TimeframeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "today", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "past", label: "Past" },
];

const FadeTransition = forwardRef(function FadeTransition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Fade ref={ref} {...props} />;
});

interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
  timeframe: TimeframeFilter;
  city: string;
  date: string;
  cities: string[];
  onTimeframeChange: (v: TimeframeFilter) => void;
  onCityChange: (v: string) => void;
  onDateChange: (v: string) => void;
}

export default function FilterSheet({
  open,
  onClose,
  timeframe,
  city,
  date,
  cities,
  onTimeframeChange,
  onCityChange,
  onDateChange,
}: FilterSheetProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slots={{ transition: FadeTransition }}
      fullWidth
      maxWidth="xs"
      sx={{
        "& .MuiDialog-container": {
          alignItems: "flex-end",
          justifyContent: "center",
          px: 2,
          pb: "calc(var(--ios-toolbar-bottom-height) + var(--ios-safe-bottom) + 12px)",
        },
      }}
      slotProps={{
        paper: {
          sx: {
            m: 0,
            width: "100%",
            maxWidth: 400,
            borderRadius: "20px",
            bgcolor: "var(--ios-bg-secondary-elevated)",
            boxShadow: "0 16px 48px rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.08)",
            overflow: "hidden",
          },
        },
        backdrop: { sx: { bgcolor: "rgba(0,0,0,0.45)" } },
      }}
    >
      <Box sx={{ px: 2, pt: 2.5, pb: 2 }}>
        <Typography
          sx={{
            fontSize: "20px",
            fontWeight: 700,
            mb: 2,
            color: "var(--ios-label-primary)",
          }}
        >
          Filters
        </Typography>

        <Stack spacing={2.5}>
          <Box>
            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--ios-label-secondary)",
                mb: 1,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Timeframe
            </Typography>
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
                  border: "none !important",
                  borderRadius: "10px !important",
                  bgcolor: "var(--ios-fill-tertiary)",
                  color: "var(--ios-label-primary)",
                  fontSize: "15px",
                  "&.Mui-selected": {
                    bgcolor: "var(--ios-accent)",
                    color: "#fff",
                    "&:hover": { bgcolor: "var(--ios-accent)" },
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
          </Box>

          <FormControl fullWidth>
            <InputLabel id="filter-city-label">Location</InputLabel>
            <Select
              labelId="filter-city-label"
              label="Location"
              value={city}
              onChange={(e) => onCityChange(e.target.value)}
              MenuProps={{
                disablePortal: true,
                slotProps: {
                  paper: {
                    sx: {
                      bgcolor: "var(--ios-bg-tertiary-elevated)",
                      backgroundImage: "none",
                    },
                  },
                },
              }}
              sx={{
                minHeight: 48,
                borderRadius: "12px",
                bgcolor: "var(--ios-fill-tertiary)",
                "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              }}
            >
              <MenuItem value="all">All cities</MenuItem>
              {cities.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box>
            <Typography
              component="label"
              htmlFor="filter-date"
              sx={{
                display: "block",
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--ios-label-secondary)",
                mb: 1,
              }}
            >
              Date
            </Typography>
            <Box
              component="input"
              id="filter-date"
              type="date"
              value={date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onDateChange(e.target.value)
              }
              sx={{
                width: "100%",
                minHeight: 48,
                px: 1.5,
                borderRadius: "12px",
                border: "none",
                bgcolor: "var(--ios-fill-tertiary)",
                color: "var(--ios-label-primary)",
                fontSize: "17px",
                fontFamily: "inherit",
                colorScheme: "dark",
                outline: "none",
              }}
            />
          </Box>

          <Button
            fullWidth
            variant="contained"
            onClick={onClose}
            sx={{
              minHeight: 50,
              borderRadius: "14px",
              bgcolor: "var(--ios-accent)",
              fontSize: "17px",
              fontWeight: 600,
              "&:hover": { bgcolor: "#0077ed" },
            }}
          >
            Apply
          </Button>
        </Stack>
      </Box>
    </Dialog>
  );
}
