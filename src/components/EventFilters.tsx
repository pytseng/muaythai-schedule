"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Menu,
  MenuItem,
  Popover,
  Stack,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CloseIcon from "@mui/icons-material/Close";
import { SPORTS } from "@/lib/filters";
import type { Sport, TimeframeFilter } from "@/lib/types";

const TIMEFRAMES: { value: TimeframeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "today", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "past", label: "Past" },
];

const SPORT_OPTIONS: { value: Sport; label: string }[] = SPORTS.map((s) => ({
  value: s,
  label: s,
}));

interface Props {
  timeframe: TimeframeFilter;
  city: string;
  date: string;
  sports: Sport[];
  cities: string[];
  onTimeframeChange: (v: TimeframeFilter) => void;
  onCityChange: (v: string) => void;
  onDateChange: (v: string) => void;
  onSportsChange: (v: Sport[]) => void;
}

/** Material filter chip: outlined at rest, filled + labeled once a non-default value is picked. */
function SelectChip<T extends string>({
  category,
  options,
  value,
  defaultValue,
  onChange,
}: {
  category: string;
  options: { value: T; label: string }[];
  value: T;
  defaultValue: T;
  onChange: (v: T) => void;
}) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const active = value !== defaultValue;
  const current = options.find((o) => o.value === value);

  return (
    <>
      <Chip
        clickable
        onClick={(e) => setAnchorEl(e.currentTarget)}
        color={active ? "primary" : "default"}
        variant={active ? "filled" : "outlined"}
        label={
          <Stack direction="row" spacing={0.25} sx={{ alignItems: "center" }}>
            <span>{active ? current?.label : category}</span>
            <ArrowDropDownIcon sx={{ fontSize: 18 }} />
          </Stack>
        }
        sx={{
          borderColor: active ? undefined : "rgba(255,255,255,0.23)",
        }}
      />
      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
      >
        {options.map((o) => (
          <MenuItem
            key={o.value}
            selected={o.value === value}
            onClick={() => {
              onChange(o.value);
              setAnchorEl(null);
            }}
          >
            {o.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

/** Same chip shell as SelectChip, but the menu stays open so multiple values can be toggled. */
function MultiSelectChip<T extends string>({
  category,
  options,
  values,
  onChange,
}: {
  category: string;
  options: { value: T; label: string }[];
  values: T[];
  onChange: (v: T[]) => void;
}) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const active = values.length > 0;
  const label = !active
    ? category
    : values.length === 1
      ? options.find((o) => o.value === values[0])?.label
      : `${values.length} selected`;

  const toggle = (v: T) => {
    onChange(
      values.includes(v) ? values.filter((x) => x !== v) : [...values, v]
    );
  };

  return (
    <>
      <Chip
        clickable
        onClick={(e) => setAnchorEl(e.currentTarget)}
        color={active ? "primary" : "default"}
        variant={active ? "filled" : "outlined"}
        label={
          <Stack direction="row" spacing={0.25} sx={{ alignItems: "center" }}>
            <span>{label}</span>
            <ArrowDropDownIcon sx={{ fontSize: 18 }} />
          </Stack>
        }
        sx={{
          borderColor: active ? undefined : "rgba(255,255,255,0.23)",
        }}
      />
      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
      >
        {options.map((o) => (
          <MenuItem key={o.value} onClick={() => toggle(o.value)} dense>
            <Checkbox
              checked={values.includes(o.value)}
              size="small"
              sx={{ p: 0, mr: 1 }}
            />
            {o.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

function DateChip({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const active = !!value;
  const label = active
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "Date";

  return (
    <>
      <Chip
        clickable
        onClick={(e) => setAnchorEl(e.currentTarget)}
        color={active ? "primary" : "default"}
        variant={active ? "filled" : "outlined"}
        label={
          <Stack direction="row" spacing={0.25} sx={{ alignItems: "center" }}>
            <span>{label}</span>
            <ArrowDropDownIcon sx={{ fontSize: 18 }} />
          </Stack>
        }
        sx={{ borderColor: active ? undefined : "rgba(255,255,255,0.23)" }}
      />
      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Stack spacing={1.5} sx={{ p: 2 }}>
          <Box
            component="input"
            type="date"
            value={value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange(e.target.value)
            }
            sx={{
              px: 1.5,
              py: 1,
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.23)",
              bgcolor: "transparent",
              color: "text.primary",
              fontFamily: "inherit",
              fontSize: "0.95rem",
              colorScheme: "dark",
              outline: "none",
            }}
          />
          {active && (
            <Button
              size="small"
              onClick={() => {
                onChange("");
                setAnchorEl(null);
              }}
            >
              Clear date
            </Button>
          )}
        </Stack>
      </Popover>
    </>
  );
}

export default function EventFilters({
  timeframe,
  city,
  date,
  sports,
  cities,
  onTimeframeChange,
  onCityChange,
  onDateChange,
  onSportsChange,
}: Props) {
  const cityOptions = [
    { value: "all", label: "All cities" },
    ...cities.map((c) => ({ value: c, label: c })),
  ];

  const anyActive =
    timeframe !== "all" || sports.length > 0 || city !== "all" || !!date;

  const resetAll = () => {
    onTimeframeChange("all");
    onSportsChange([]);
    onCityChange("all");
    onDateChange("");
  };

  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
      <SelectChip
        category="Time"
        options={TIMEFRAMES}
        value={timeframe}
        defaultValue="all"
        onChange={onTimeframeChange}
      />
      <MultiSelectChip
        category="Sport"
        options={SPORT_OPTIONS}
        values={sports}
        onChange={onSportsChange}
      />
      <SelectChip
        category="Location"
        options={cityOptions}
        value={city}
        defaultValue="all"
        onChange={onCityChange}
      />
      <DateChip value={date} onChange={onDateChange} />
      {anyActive && (
        <Chip
          clickable
          onClick={resetAll}
          icon={<CloseIcon sx={{ fontSize: 16 }} />}
          label="Reset"
          variant="outlined"
          sx={{ borderColor: "rgba(255,255,255,0.23)", color: "text.secondary" }}
        />
      )}
    </Stack>
  );
}
