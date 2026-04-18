import React from "react";
import { Box, Typography, Link } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

const Footer = () => (
  <Box
    component="footer"
    py={3}
    px={2}
    sx={{
      background: "#F8FAFC",
      borderTop: "1px solid #E5E7EB",
      textAlign: "center"
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 0.5 }}>
      <CodeIcon sx={{ fontSize: 18, color: "#2563EB" }} />
      <Typography fontWeight={700} color="#1E3A8A" fontSize={14}>
        EduCode Hub
      </Typography>
    </Box>
    <Typography color="#9CA3AF" fontSize={13}>
      © {new Date().getFullYear()} EduCode Hub • Learn JavaScript the Smart Way
    </Typography>
  </Box>
);

export default Footer;