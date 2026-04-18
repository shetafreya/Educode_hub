import React, { useRef } from "react";
import {
  Box, Typography, Paper, Button, Divider, Chip
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { getCurrentUser } from "../services/authService";

const Certificate = () => {
  const navigate       = useNavigate();
  const certificateRef = useRef(null);

  const user     = getCurrentUser() || {};
  const userName = user.name || "Student";

  const quizResult = JSON.parse(sessionStorage.getItem("quizResult") || "{}");
  const score  = quizResult.score ?? "—";
  const total  = quizResult.total ?? "—";
  const level  = quizResult.level ?? "Beginner";

  const courseName = `JavaScript — ${level.charAt(0).toUpperCase() + level.slice(1)}`;
  const date = new Date().toLocaleDateString("en-IN", {
    year: "numeric", month: "long", day: "numeric"
  });

  const downloadPDF = async () => {
    const el = certificateRef.current;
    const canvas = await html2canvas(el, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("landscape", "mm", "a4");
    const w = pdf.internal.pageSize.getWidth();
    const h = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, "PNG", 0, 0, w, h);
    pdf.save(`${userName}_EduCode_Certificate.pdf`);
  };

  return (
    <Box
      minHeight="calc(100vh - 130px)"
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
      pt={{ xs: 2, sm: 4 }}
      px={{ xs: 1, sm: 2 }}
      pb={6}
      sx={{ background: "linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 100%)" }}
    >
      <Box sx={{ width: "100%", maxWidth: 860 }}>

        {/* BACK BUTTON */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/topics")}
          sx={{ mb: 2, color: "#1E40AF", "&:hover": { bgcolor: "#EFF6FF" } }}
        >
          Back to Topics
        </Button>

        {/* CERTIFICATE CARD */}
        <Paper
          ref={certificateRef}
          elevation={0}
          sx={{
            width: "100%",
            p: { xs: 2.5, sm: 5, md: 7 },
            textAlign: "center",
            borderRadius: { xs: 3, sm: 4 },
            border: "4px solid #93C5FD",
            background: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box"
          }}
        >
          {/* Decorative corners */}
          {[0, 1, 2, 3].map((i) => (
            <Box
              key={i}
              sx={{
                position: "absolute",
                width: { xs: 36, sm: 60 },
                height: { xs: 36, sm: 60 },
                borderTop:    i < 2  ? "5px solid #60A5FA" : "none",
                borderBottom: i >= 2 ? "5px solid #60A5FA" : "none",
                borderLeft:   i % 2 === 0 ? "5px solid #60A5FA" : "none",
                borderRight:  i % 2 === 1 ? "5px solid #60A5FA" : "none",
                top:    i < 2  ? 10 : "auto",
                bottom: i >= 2 ? 10 : "auto",
                left:   i % 2 === 0 ? 10 : "auto",
                right:  i % 2 === 1 ? 10 : "auto"
              }}
            />
          ))}

          {/* TROPHY */}
          <Box
            sx={{
              width: { xs: 56, sm: 72 },
              height: { xs: 56, sm: 72 },
              borderRadius: "50%",
              background: "linear-gradient(135deg, #FEF9C3, #FDE047)",
              display: "flex", alignItems: "center", justifyContent: "center",
              mx: "auto", mb: 2,
              boxShadow: "0 4px 20px rgba(250,204,21,0.3)"
            }}
          >
            <EmojiEventsIcon sx={{ fontSize: { xs: 28, sm: 36 }, color: "#B45309" }} />
          </Box>

          {/* TITLE */}
          <Typography
            fontWeight={800}
            sx={{
              background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: { xs: "1.3rem", sm: "2rem", md: "2.6rem" },
              lineHeight: 1.2,
              mb: 1
            }}
          >
            Certificate of Completion
          </Typography>

          <Typography
            color="#9CA3AF"
            letterSpacing={2}
            mb={2}
            sx={{
              textTransform: "uppercase",
              fontSize: { xs: 10, sm: 13 }
            }}
          >
            This is to certify that
          </Typography>

          <Divider sx={{ maxWidth: 160, mx: "auto", mb: 2, borderColor: "#BFDBFE" }} />

          {/* NAME */}
          <Typography
            fontWeight={800}
            color="#1E3A8A"
            sx={{
              fontSize: { xs: "1.2rem", sm: "1.8rem", md: "2.2rem" },
              borderBottom: "3px solid #60A5FA",
              display: "inline-block",
              pb: 0.5,
              px: { xs: 1, sm: 2 },
              mb: 2,
              wordBreak: "break-word"
            }}
          >
            {userName}
          </Typography>

          <Typography fontSize={{ xs: 13, sm: 15 }} color="#374151" mt={0.5}>
            has successfully completed the course
          </Typography>

          <Typography
            fontWeight={700}
            mt={1}
            mb={2}
            color="#2563EB"
            sx={{ fontSize: { xs: "1rem", sm: "1.3rem" } }}
          >
            {courseName}
          </Typography>

          {/* SCORE BADGES */}
          {quizResult.score !== undefined && (
            <Box sx={{ display: "flex", justifyContent: "center", gap: 1.5, mb: 2, flexWrap: "wrap" }}>
              <Chip
                label={`Quiz Score: ${score} / ${total}`}
                sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 700, fontSize: { xs: 11, sm: 13 } }}
              />
              <Chip
                label={`Level: ${level}`}
                sx={{ bgcolor: "#EFF6FF", color: "#1E40AF", fontWeight: 700, fontSize: { xs: 11, sm: 13 } }}
              />
            </Box>
          )}

          <Typography color="#6B7280" fontSize={{ xs: 12, sm: 14 }}>
            Date of Completion: <b style={{ color: "#374151" }}>{date}</b>
          </Typography>

          {/* SIGNATURE ROW */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "flex-end",
              mt: { xs: 3, sm: 5 },
              px: { xs: 0, sm: 3 },
              flexWrap: "wrap",
              gap: 2
            }}
          >
            <Box textAlign="center">
              <Box sx={{ width: { xs: 120, sm: 160 }, borderBottom: "2px solid #374151", mb: 1, mx: "auto" }} />
              <Typography fontWeight={700} color="#374151" fontSize={{ xs: 12, sm: 14 }}>
                Instructor
              </Typography>
              <Typography fontSize={{ xs: 11, sm: 12 }} color="#9CA3AF">
                EduCode Hub
              </Typography>
            </Box>

            {/* SEAL */}
            <Box textAlign="center">
              <Box
                sx={{
                  width: { xs: 70, sm: 90 },
                  height: { xs: 70, sm: 90 },
                  borderRadius: "50%",
                  border: "3px solid #60A5FA",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto", mb: 1,
                  bgcolor: "#EFF6FF"
                }}
              >
                <Typography fontWeight={800} color="#1E40AF" fontSize={{ xs: 8, sm: 10 }} lineHeight={1.3}>
                  EDUCODE<br />HUB
                </Typography>
                <Typography fontSize={{ xs: 8, sm: 9 }} color="#60A5FA">✦ CERTIFIED ✦</Typography>
              </Box>
              <Typography fontSize={{ xs: 11, sm: 12 }} color="#9CA3AF">Authorized Seal</Typography>
            </Box>
          </Box>
        </Paper>

        {/* ACTION BUTTONS */}
        <Box mt={3} display="flex" justifyContent="center" gap={2} flexWrap="wrap">
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={downloadPDF}
            sx={{
              px: { xs: 3, sm: 4 }, py: 1.2, borderRadius: 2, fontWeight: 700,
              fontSize: { xs: 13, sm: 15 },
              background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
              boxShadow: "0 4px 15px rgba(37,99,235,0.3)",
              "&:hover": {
                background: "linear-gradient(135deg, #1e40af, #3b82f6)",
                boxShadow: "0 6px 20px rgba(37,99,235,0.4)"
              }
            }}
          >
            Download PDF
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/quiz")}
            sx={{
              px: { xs: 3, sm: 4 }, py: 1.2, borderRadius: 2,
              fontSize: { xs: 13, sm: 15 },
              borderColor: "#60A5FA", color: "#1E40AF",
              "&:hover": { borderColor: "#2563EB", bgcolor: "#EFF6FF" }
            }}
          >
            Take Another Quiz
          </Button>
        </Box>

      </Box>
    </Box>
  );
};

export default Certificate;