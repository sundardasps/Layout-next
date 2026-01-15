"use client";

import { useState } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Drawer from "@mui/material/Drawer";

import TopNav from "@/components/TopNav";
import LeftSidebar from "@/components/LeftSidebar";
import Feed from "@/components/Feed";
import RightSidebar from "@/components/RightSidebar";

const APPBAR_HEIGHT = 64;
const CONTENT_TOP_GAP = 16;



export default function HomePage() {
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);

  return (
    <Stack minHeight="100vh">
      {/* Top Navigation with mobile drawer triggers */}
      <TopNav
        onLeftMenuClick={() => setLeftDrawerOpen(true)}
        onRightMenuClick={() => setRightDrawerOpen(true)}
      />

      {/* Main Content */}
      <Box sx={{ flex: 1 }}>
        <Container maxWidth="lg" disableGutters sx={{ px: { xs: 0, md: 2 } }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 0, md: 2 },
            }}
          >
            {/* Left Sidebar (desktop only) */}
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                width: { md: "25%" },
                position: "sticky",
                top: APPBAR_HEIGHT + CONTENT_TOP_GAP,
                alignSelf: "flex-start",
              }}
            >
              <LeftSidebar />
            </Box>

            {/* Feed */}
            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
              }}
            >
              <Feed />
            </Box>

            {/* Right Sidebar (desktop only) */}
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                width: { md: "25%" },
                position: "sticky",
                top: APPBAR_HEIGHT + CONTENT_TOP_GAP,
                alignSelf: "flex-start",
              }}
            >
              <RightSidebar />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Mobile Left Drawer */}
      <Drawer
        anchor="left"
        open={leftDrawerOpen}
        onClose={() => setLeftDrawerOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <LeftSidebar />
        </Box>
      </Drawer>

      {/* Mobile Right Drawer */}
      <Drawer
        anchor="right"
        open={rightDrawerOpen}
        onClose={() => setRightDrawerOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <RightSidebar />
        </Box>
      </Drawer>
    </Stack>
  );
}
