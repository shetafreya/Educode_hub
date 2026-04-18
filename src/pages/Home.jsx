import React, { useState } from "react";
import {
  Box, Button, TextField, Typography, Paper,
  CircularProgress, Alert, InputAdornment, IconButton
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CodeIcon from "@mui/icons-material/Code";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

const Home = () => {
  const navigate = useNavigate();
  const [form,    setForm]    = useState({ name: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [showPw,  setShowPw]  = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!form.name.trim() || !form.password.trim()) {
      setError("Name and password required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await loginUser(form);
      if (result.success) {
        navigate("/topics");
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Something went wrong. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <Box
      minHeight="calc(100vh - 130px)"
      display="flex"
      justifyContent="center"
      alignItems="center"
      sx={{
        background: "linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 50%, #EFF6FF 100%)",
        px: 2,
        py: 4
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          border: "1px solid #BFDBFE",
          boxShadow: "0 20px 60px rgba(37,99,235,0.08)"
        }}
      >
        {/* HEADER */}
        <Box textAlign="center" mb={4}>
          <Box
            sx={{
              width: 56, height: 56,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
              display: "flex", alignItems: "center", justifyContent: "center",
              mx: "auto", mb: 2
            }}
          >
            <CodeIcon sx={{ color: "white", fontSize: 28 }} />
          </Box>
          <Typography variant="h5" fontWeight={800} color="#1E3A8A">
            Welcome Back
          </Typography>
          <Typography fontSize={14} color="#6B7280" mt={0.5}>
            Login to continue learning JavaScript
          </Typography>
        </Box>

        {/* ERROR */}
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* FIELDS */}
        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={form.name}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={loading}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonIcon fontSize="small" sx={{ color: "#93C5FD" }} />
              </InputAdornment>
            )
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              "&:hover fieldset": { borderColor: "#60A5FA" },
              "&.Mui-focused fieldset": { borderColor: "#2563EB" }
            }
          }}
        />

        <TextField
          label="Password"
          name="password"
          type={showPw ? "text" : "password"}
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={loading}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon fontSize="small" sx={{ color: "#93C5FD" }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPw(!showPw)} edge="end" size="small">
                  {showPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                </IconButton>
              </InputAdornment>
            )
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              "&:hover fieldset": { borderColor: "#60A5FA" },
              "&.Mui-focused fieldset": { borderColor: "#2563EB" }
            }
          }}
        />

        {/* LOGIN BUTTON */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleLogin}
          disabled={loading}
          sx={{
            mt: 3, py: 1.4, borderRadius: 2,
            fontWeight: 700, fontSize: 15,
            background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
            boxShadow: "0 4px 15px rgba(37,99,235,0.3)",
            "&:hover": {
              background: "linear-gradient(135deg, #1e40af, #3b82f6)",
              boxShadow: "0 6px 20px rgba(37,99,235,0.4)"
            },
            "&:disabled": { opacity: 0.7 }
          }}
        >
          {loading ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CircularProgress size={18} sx={{ color: "white" }} />
              <span>Verifying...</span>
            </Box>
          ) : (
            "Log In →"
          )}
        </Button>

        {/* SIGNUP LINK */}
        <Typography textAlign="center" mt={3} fontSize={14} color="#6B7280">
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{ fontWeight: 700, color: "#2563EB", textDecoration: "none" }}
          >
            Sign Up
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Home;