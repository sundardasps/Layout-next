"use client";

import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Container from "@mui/material/Container";

import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ChatIcon from "@mui/icons-material/Chat";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

interface TopNavProps {
  onLeftMenuClick?: () => void;
  onRightMenuClick?: () => void;
}

export default function TopNav({
  onLeftMenuClick,
  onRightMenuClick,
}: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  return (
    <AppBar position="sticky">
      <Container disableGutters>
        <Toolbar sx={{ px: { xs: 1, sm: 2 }, gap: 1 }}>
          {/* Logo or Back Button */}
          {searchOpen ? (
            <IconButton
              color="inherit"
              onClick={() => setSearchOpen(false)}
              sx={{ display: { xs: "flex", sm: "none" } }}
            >
              <ArrowBackIcon />
            </IconButton>
          ) : (
            <Typography variant="h4" noWrap sx={{ display: { xs: "block" } }}>
              in
            </Typography>
          )}

          {/* Search Input */}
          <Box
            sx={{
              width: { xs: "100%", sm: 360 },
              flex: { xs: 1, sm: "unset" },
              display: { xs: searchOpen ? "flex" : "none", sm: "flex" },
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search"
              autoFocus={searchOpen}
              onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "white",
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Spacer */}
          <Box sx={{ flex: 1 }} />

          {/* Desktop Icons */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ display: { xs: "none", sm: "flex" } }}
          >
            <IconButton color="inherit">
              <HomeIcon />
            </IconButton>
            <IconButton color="inherit">
              <PeopleIcon />
            </IconButton>
            <IconButton color="inherit">
              <WorkIcon />
            </IconButton>
            <IconButton color="inherit">
              <ChatIcon />
            </IconButton>
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
            <IconButton color="inherit">
              <AccountCircleIcon />
            </IconButton>
          </Stack>

          {/* Mobile Icons */}
          {!searchOpen && (
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ display: { xs: "flex", sm: "none" } }}
            >
              <IconButton color="inherit" onClick={() => setSearchOpen(true)}>
                <SearchIcon />
              </IconButton>
              <IconButton color="inherit">
                <HomeIcon />
              </IconButton>
              <IconButton color="inherit">
                <PeopleIcon />
              </IconButton>

              <IconButton
                color="inherit"
                onClick={(e) => setMenuAnchor(e.currentTarget)}
              >
                <MoreVertIcon />
              </IconButton>
            </Stack>
          )}

          {/* Mobile More Menu */}
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
          >
            <MenuItem>
              <WorkIcon sx={{ mr: 1 }} /> Jobs
            </MenuItem>
            <MenuItem>
              <ChatIcon sx={{ mr: 1 }} /> Messaging
            </MenuItem>
            <MenuItem>
              <NotificationsIcon sx={{ mr: 1 }} /> Notifications
            </MenuItem>
            <MenuItem>
              <AccountCircleIcon sx={{ mr: 1 }} /> Profile
            </MenuItem>
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
