"use client";

import { Box, IconButton, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import RefreshIcon from "@mui/icons-material/Refresh";

interface BottomToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onFilterClick: () => void;
  onRefreshClick: () => void;
  refreshing?: boolean;
}

export default function BottomToolbar({
  search,
  onSearchChange,
  onFilterClick,
  onRefreshClick,
  refreshing = false,
}: BottomToolbarProps) {
  return (
    <Box
      sx={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 20,
        px: "var(--ios-screen-padding)",
        pb: "calc(10px + var(--ios-safe-bottom))",
        pt: 1,
        background:
          "linear-gradient(to top, rgba(0,0,0,0.54) 0%, rgba(0,0,0,0.27) 30%, rgba(0,0,0,0) 100%)",
        pointerEvents: "none",
        "& > *": { pointerEvents: "auto" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            minHeight: 44,
            px: "12px",
            borderRadius: "12px",
            bgcolor: "var(--ios-fill-tertiary)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          <SearchIcon sx={{ fontSize: 18, color: "var(--ios-label-secondary)" }} />
          <InputBase
            fullWidth
            placeholder="Search events"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            sx={{
              fontSize: "17px",
              color: "var(--ios-label-primary)",
              "& input::placeholder": {
                color: "var(--ios-label-tertiary)",
                opacity: 1,
              },
            }}
          />
        </Box>

        <IconButton
          aria-label="Refresh live events"
          onClick={onRefreshClick}
          disabled={refreshing}
          sx={{
            width: 44,
            height: 44,
            borderRadius: "12px",
            bgcolor: "var(--ios-fill-tertiary)",
            backdropFilter: "blur(20px)",
            color: "var(--ios-label-primary)",
            "&:hover": { bgcolor: "var(--ios-bg-tertiary-elevated)" },
          }}
        >
          <RefreshIcon
            sx={{
              fontSize: 20,
              animation: refreshing ? "spin 1s linear infinite" : "none",
              "@keyframes spin": {
                from: { transform: "rotate(0deg)" },
                to: { transform: "rotate(360deg)" },
              },
            }}
          />
        </IconButton>

        <IconButton
          aria-label="Filter events"
          onClick={onFilterClick}
          sx={{
            width: 44,
            height: 44,
            borderRadius: "12px",
            bgcolor: "var(--ios-fill-tertiary)",
            backdropFilter: "blur(20px)",
            color: "var(--ios-label-primary)",
            "&:hover": { bgcolor: "var(--ios-bg-tertiary-elevated)" },
          }}
        >
          <TuneIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
