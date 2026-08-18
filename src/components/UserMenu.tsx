"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Divider,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import GoogleIcon from "@mui/icons-material/Google";

/** Flip on once Google OAuth + R2 credentials are verified in production. */
const SIGN_IN_UI_ENABLED = false;

export default function UserMenu() {
  const { data: session, status } = useSession();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  if (status === "loading") {
    return SIGN_IN_UI_ENABLED ? (
      <CircularProgress size={22} sx={{ color: "text.secondary" }} />
    ) : null;
  }

  if (!session?.user) {
    if (!SIGN_IN_UI_ENABLED) return null;
    return (
      <Button
        onClick={() => signIn("google")}
        startIcon={<GoogleIcon sx={{ fontSize: 18 }} />}
        variant="outlined"
        size="small"
        sx={{
          minHeight: 36,
          borderColor: "rgba(255,255,255,0.23)",
          color: "text.primary",
          whiteSpace: "nowrap",
        }}
      >
        Sign in
      </Button>
    );
  }

  const { user } = session;

  return (
    <>
      <Avatar
        src={user.image ?? undefined}
        alt={user.name ?? "Account"}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{ width: 36, height: 36, cursor: "pointer" }}
      >
        {user.name?.[0]}
      </Avatar>
      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Box sx={{ px: 2, py: 1, maxWidth: 240 }}>
          <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>
            {user.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {user.email}
          </Typography>
        </Box>
        <Divider />
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            signOut();
          }}
        >
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Sign out
        </MenuItem>
      </Menu>
    </>
  );
}
