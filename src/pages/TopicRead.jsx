import React, { useState } from "react";
import {
  Box, Typography, List, ListItemButton, Divider,
  Chip, Button, Stack, Drawer, IconButton, Paper
} from "@mui/material";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";
import SchoolIcon from "@mui/icons-material/School";
import topicData from "../data";
import topicContent from "../services/topicContent";

const LEVELS = ["beginner", "intermediate", "advanced"];

const LEVEL_COLORS = {
  beginner:     { bg: "#DCFCE7", text: "#166534", border: "#86EFAC" },
  intermediate: { bg: "#FEF9C3", text: "#854D0E", border: "#FDE047" },
  advanced:     { bg: "#FEE2E2", text: "#991B1B", border: "#FCA5A5" }
};

const TopicRead = () => {
  const [levelKey,    setLevelKey]    = useState("beginner");
  const [active,      setActive]      = useState({ sectionIndex: null, topicIndex: null });
  const [mobileOpen,  setMobileOpen]  = useState(false);

  const { level, sections } = topicData[levelKey];

  const topicName =
    active.topicIndex !== null
      ? sections[active.sectionIndex].topics[active.topicIndex]
      : null;

  const content = topicName ? topicContent(level, topicName) : null;
  const lc = LEVEL_COLORS[levelKey];

  // Count total topics per level
  const totalTopics = sections.reduce((acc, s) => acc + s.topics.length, 0);

  const SidebarContent = ({ onSelect }) => (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* LEVEL HEADER */}
      <Box sx={{ p: 2, borderBottom: "1px solid #E5E7EB" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <SchoolIcon sx={{ color: "#2563EB", fontSize: 20 }} />
          <Typography fontWeight={800} color="#1E3A8A" fontSize={15}>
            JavaScript Levels
          </Typography>
        </Box>

        <Stack direction="column" spacing={1}>
          {LEVELS.map(key => (
            <Button
              key={key}
              size="small"
              fullWidth
              variant={levelKey === key ? "contained" : "outlined"}
              onClick={() => {
                setLevelKey(key);
                setActive({ sectionIndex: null, topicIndex: null });
                onSelect?.();
              }}
              sx={{
                justifyContent: "flex-start",
                borderRadius: 2,
                textTransform: "capitalize",
                fontWeight: levelKey === key ? 700 : 500,
                background: levelKey === key
                  ? "linear-gradient(135deg, #1E3A8A, #2563EB)"
                  : "#FFFFFF",
                color: levelKey === key ? "white" : "#374151",
                borderColor: "#E5E7EB",
                "&:hover": {
                  background: levelKey === key
                    ? "linear-gradient(135deg, #1e40af, #3b82f6)"
                    : "#EFF6FF"
                }
              }}
            >
              {key === "beginner"     && "🟢 "}
              {key === "intermediate" && "🟡 "}
              {key === "advanced"     && "🔴 "}
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </Button>
          ))}
        </Stack>

        <Typography fontSize={11} color="#9CA3AF" mt={1.5}>
          {totalTopics} topics available
        </Typography>
      </Box>

      {/* TOPIC LIST */}
      <Box sx={{ flex: 1, overflowY: "auto", p: 1 }}>
        {sections.map((section, sIndex) => (
          <Box key={sIndex} mt={1.5}>
            <Typography
              fontWeight={700}
              color="#1E3A8A"
              fontSize={12}
              px={1}
              py={0.5}
              sx={{ letterSpacing: 0.3 }}
            >
              {section.title}
            </Typography>

            <List dense disablePadding>
              {section.topics.map((topic, tIndex) => {
                const isSelected =
                  active.sectionIndex === sIndex && active.topicIndex === tIndex;
                return (
                  <ListItemButton
                    key={tIndex}
                    selected={isSelected}
                    onClick={() => {
                      setActive({ sectionIndex: sIndex, topicIndex: tIndex });
                      onSelect?.();
                    }}
                    sx={{
                      borderRadius: 1.5,
                      mb: 0.3,
                      fontSize: 13,
                      py: 0.6,
                      pl: 2,
                      "&.Mui-selected": {
                        bgcolor: "#EFF6FF",
                        color: "#1E40AF",
                        fontWeight: 700,
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          left: 0, top: "20%", bottom: "20%",
                          width: 3,
                          bgcolor: "#2563EB",
                          borderRadius: 2
                        },
                        position: "relative"
                      },
                      "&:hover": { bgcolor: "#F0F9FF" }
                    }}
                  >
                    {topic}
                  </ListItemButton>
                );
              })}
            </List>
          </Box>
        ))}
      </Box>
    </Box>
  );

  return (
    <Box
      display="flex"
      height="calc(100vh - 64px)"
      bgcolor="#F8FAFC"
      overflow="hidden"
    >
      {/* DESKTOP SIDEBAR */}
      <Box
        width={280}
        sx={{
          borderRight: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
          display: { xs: "none", md: "block" },
          overflowY: "auto"
        }}
      >
        <SidebarContent />
      </Box>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280 } }}
      >
        <SidebarContent onSelect={() => setMobileOpen(false)} />
      </Drawer>

      {/* MAIN CONTENT */}
      <Box
        flex={1}
        sx={{ overflowY: "auto", p: { xs: 2, sm: 3, md: 4 } }}
      >
        {/* Mobile menu button */}
        <Button
          startIcon={<MenuIcon />}
          size="small"
          onClick={() => setMobileOpen(true)}
          sx={{
            display: { xs: "flex", md: "none" },
            mb: 2,
            color: "#1E40AF",
            border: "1px solid #BFDBFE",
            borderRadius: 2,
            bgcolor: "white"
          }}
        >
          Topics Menu
        </Button>

        {active.topicIndex === null ? (
          /* WELCOME STATE */
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              py: 8
            }}
          >
            <Box
              sx={{
                width: 80, height: 80,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
                display: "flex", alignItems: "center", justifyContent: "center",
                mb: 3, fontSize: 36
              }}
            >
              📚
            </Box>
            <Typography variant="h5" fontWeight={700} color="#1E3A8A" mb={1}>
              Select a Topic
            </Typography>
            <Typography color="#6B7280" maxWidth={400}>
              Choose any topic from the left panel to start learning. From JavaScript basics to advanced patterns — all in one place.
            </Typography>
          </Box>
        ) : (
          /* TOPIC CONTENT */
          <Box maxWidth={780}>
            {/* BREADCRUMB */}
            <Typography fontSize={12} color="#9CA3AF" mb={1.5}>
              JavaScript › {level} › {sections[active.sectionIndex].title}
            </Typography>

            {/* TITLE */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, flexWrap: "wrap" }}>
              <Typography
                variant="h4"
                fontWeight={800}
                color="#1E3A8A"
                fontSize={{ xs: "1.5rem", sm: "2rem" }}
              >
                {topicName}
              </Typography>
              <Chip
                label={level}
                size="small"
                sx={{
                  bgcolor: lc.bg,
                  color: lc.text,
                  fontWeight: 700,
                  border: `1px solid ${lc.border}`,
                  fontSize: 12
                }}
              />
            </Box>

            {/* EXPLANATION */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                mb: 3,
                borderRadius: 3,
                border: "1px solid #E5E7EB",
                bgcolor: "white"
              }}
            >
              <Typography
                fontSize={11}
                fontWeight={700}
                color="#9CA3AF"
                letterSpacing={1}
                mb={1.5}
                sx={{ textTransform: "uppercase" }}
              >
                📖 Explanation
              </Typography>
              <Typography
                color="#374151"
                lineHeight={1.85}
                fontSize={{ xs: 14, sm: 15 }}
              >
                {content.explanation}
              </Typography>
            </Paper>

            {/* SYNTAX */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                mb: 3,
                borderRadius: 3,
                bgcolor: "#0F172A",
                border: "1px solid #1E293B"
              }}
            >
              <Typography
                fontSize={11}
                fontWeight={700}
                color="#64748B"
                letterSpacing={1}
                mb={1.5}
                sx={{ textTransform: "uppercase" }}
              >
                📌 Syntax
              </Typography>
              <Typography
                component="pre"
                fontFamily="'Fira Code', 'Courier New', monospace"
                fontSize={{ xs: 12, sm: 13 }}
                color="#E2E8F0"
                sx={{
                  m: 0,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  lineHeight: 1.7
                }}
              >
                {content.syntax}
              </Typography>
            </Paper>

            {/* EXAMPLE */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                mb: 3,
                borderRadius: 3,
                bgcolor: "#0F172A",
                border: "1px solid #1E293B"
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Typography
                  fontSize={11}
                  fontWeight={700}
                  color="#64748B"
                  letterSpacing={1}
                  sx={{ textTransform: "uppercase" }}
                >
                  💡 Example
                </Typography>
                <Chip
                  label="JavaScript"
                  size="small"
                  sx={{ bgcolor: "#1E293B", color: "#F59E0B", fontSize: 10, fontWeight: 700 }}
                />
              </Box>
              <Typography
                component="pre"
                fontFamily="'Fira Code', 'Courier New', monospace"
                fontSize={{ xs: 12, sm: 13 }}
                color="#E2E8F0"
                sx={{
                  m: 0,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  lineHeight: 1.7
                }}
              >
                {content.example}
              </Typography>
            </Paper>

            {/* NAVIGATION BUTTONS */}
            <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
              {/* Previous topic */}
              {(active.topicIndex > 0 || active.sectionIndex > 0) && (
                <Button
                  variant="outlined"
                  sx={{ borderRadius: 2, borderColor: "#BFDBFE", color: "#1E40AF" }}
                  onClick={() => {
                    if (active.topicIndex > 0) {
                      setActive(a => ({ ...a, topicIndex: a.topicIndex - 1 }));
                    } else {
                      const prevSection = active.sectionIndex - 1;
                      setActive({
                        sectionIndex: prevSection,
                        topicIndex: sections[prevSection].topics.length - 1
                      });
                    }
                  }}
                >
                  ← Previous
                </Button>
              )}

              {/* Next topic */}
              {(active.topicIndex < sections[active.sectionIndex].topics.length - 1 ||
                active.sectionIndex < sections.length - 1) && (
                <Button
                  variant="contained"
                  sx={{
                    borderRadius: 2,
                    background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
                    "&:hover": { background: "linear-gradient(135deg, #1e40af, #3b82f6)" }
                  }}
                  onClick={() => {
                    if (active.topicIndex < sections[active.sectionIndex].topics.length - 1) {
                      setActive(a => ({ ...a, topicIndex: a.topicIndex + 1 }));
                    } else {
                      setActive({
                        sectionIndex: active.sectionIndex + 1,
                        topicIndex: 0
                      });
                    }
                  }}
                >
                  Next →
                </Button>
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default TopicRead;