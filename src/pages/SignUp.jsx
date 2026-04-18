import React, { useState } from "react";
import {
  Box, Button, TextField, Typography, Paper,
  CircularProgress, Alert, InputAdornment,
  IconButton, LinearProgress, Tooltip
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CodeIcon from "@mui/icons-material/Code";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";

// Password strength checker
const getPasswordStrength = (pw) => {
  if (!pw) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 6)           score++;
  if (pw.length >= 10)          score++;
  if (/[A-Z]/.test(pw))         score++;
  if (/[0-9]/.test(pw))         score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = {
    0: { label: "",            color: "" },
    1: { label: "Weak",        color: "#EF4444" },
    2: { label: "Fair",        color: "#F59E0B" },
    3: { label: "Good",        color: "#3B82F6" },
    4: { label: "Strong",      color: "#10B981" },
    5: { label: "Very Strong", color: "#059669" }
  };
  return { score, ...map[Math.min(score, 5)] };
};

const InputField = ({ label, name, type = "text", value, onChange, disabled, icon, endAdornment, ...props }) => (
  <TextField
    label={label}
    name={name}
    type={type}
    fullWidth
    margin="normal"
    value={value}
    onChange={onChange}
    disabled={disabled}
    InputProps={{
      startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
      ...(endAdornment ? { endAdornment } : {})
    }}
    sx={{
      "& .MuiOutlinedInput-root": {
        borderRadius: 2,
        "&:hover fieldset":       { borderColor: "#60A5FA" },
        "&.Mui-focused fieldset": { borderColor: "#2563EB" }
      }
    }}
    {...props}
  />
);

const SignUp = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", cpassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");
  const [showPw,  setShowPw]  = useState(false);
  const [showCPw, setShowCPw] = useState(false);

  const pwStrength = getPasswordStrength(form.password);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password || !form.cpassword) {
      setError("Please fill all fields");
      return;
    }
    if (form.password !== form.cpassword) {
      setError("Passwords do not match ❌");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await signupUser(form);
      if (result.success) {
        setSuccess(result.message);
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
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
          maxWidth: 440,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          border: "1px solid #BFDBFE",
          boxShadow: "0 20px 60px rgba(37,99,235,0.08)"
        }}
      >
        {/* HEADER */}
        <Box textAlign="center" mb={3}>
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
            Create Account
          </Typography>
          <Typography fontSize={14} color="#6B7280" mt={0.5}>
            Join EduCode & start learning JavaScript 🚀
          </Typography>
        </Box>

        {/* ALERTS */}
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2, whiteSpace: "pre-line" }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert
            severity="success"
            icon={<CheckCircleIcon />}
            sx={{ mb: 2, borderRadius: 2 }}
          >
            {success} — Redirecting to login...
          </Alert>
        )}

        {/* FIELDS */}
        <InputField
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          disabled={loading}
          icon={<PersonIcon fontSize="small" sx={{ color: "#93C5FD" }} />}
        />

        <InputField
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          disabled={loading}
          icon={<EmailIcon fontSize="small" sx={{ color: "#93C5FD" }} />}
        />

        <InputField
          label="Password"
          name="password"
          type={showPw ? "text" : "password"}
          value={form.password}
          onChange={handleChange}
          disabled={loading}
          icon={<LockIcon fontSize="small" sx={{ color: "#93C5FD" }} />}
          endAdornment={
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPw(!showPw)} size="small">
                {showPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </IconButton>
            </InputAdornment>
          }
        />

        {/* PASSWORD STRENGTH */}
        {form.password && (
          <Box sx={{ mt: 0.5, mb: 1, px: 0.5 }}>
            <LinearProgress
              variant="determinate"
              value={(pwStrength.score / 5) * 100}
              sx={{
                height: 4, borderRadius: 2,
                bgcolor: "#E5E7EB",
                "& .MuiLinearProgress-bar": { bgcolor: pwStrength.color, borderRadius: 2 }
              }}
            />
            <Typography fontSize={11} sx={{ color: pwStrength.color, mt: 0.3 }}>
              Password strength: {pwStrength.label}
            </Typography>
          </Box>
        )}

        <InputField
          label="Confirm Password"
          name="cpassword"
          type={showCPw ? "text" : "password"}
          value={form.cpassword}
          onChange={handleChange}
          disabled={loading}
          icon={<LockIcon fontSize="small" sx={{ color: "#93C5FD" }} />}
          endAdornment={
            <InputAdornment position="end">
              <IconButton onClick={() => setShowCPw(!showCPw)} size="small">
                {showCPw ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </IconButton>
            </InputAdornment>
          }
        />

        {/* SUBMIT */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleSubmit}
          disabled={loading || !!success}
          sx={{
            mt: 3, py: 1.4, borderRadius: 2,
            fontWeight: 700, fontSize: 15,
            background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
            boxShadow: "0 4px 15px rgba(37,99,235,0.3)",
            "&:hover": {
              background: "linear-gradient(135deg, #1e40af, #3b82f6)",
              boxShadow: "0 6px 20px rgba(37,99,235,0.4)"
            }
          }}
        >
          {loading ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CircularProgress size={18} sx={{ color: "white" }} />
              <span>Creating Account...</span>
            </Box>
          ) : (
            "Create Account →"
          )}
        </Button>

        <Typography textAlign="center" mt={3} fontSize={14} color="#6B7280">
          Already have an account?{" "}
          <Link to="/login" style={{ fontWeight: 700, color: "#2563EB", textDecoration: "none" }}>
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default SignUp;