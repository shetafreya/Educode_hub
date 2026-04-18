import React, { useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, Box,
  IconButton, Drawer, List, ListItemButton,
  ListItemText, Divider, Avatar
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import CodeIcon from "@mui/icons-material/Code";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/authService";

const NAV_LINKS = [
  { label: "Topics",      to: "/topics"      },
  { label: "Quiz",        to: "/quiz"        },
  { label: "Certificate", to: "/certificate" }
];

const Navbar = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const user      = getCurrentUser();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    setOpen(false);
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* ── APPBAR ─────────────────────────────────────── */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #60A5FA 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.15)"
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>

          {/* LOGO */}
          <Box
            component={Link}
            to={user ? "/topics" : "/login"}
            sx={{
              display: "flex", alignItems: "center", gap: 1,
              textDecoration: "none", color: "white"
            }}
          >
            <CodeIcon sx={{ fontSize: 26 }} />
            <Typography
              variant="h6"
              fontWeight={800}
              letterSpacing={-0.5}
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              EduCode Hub
            </Typography>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{ display: { xs: "block", sm: "none" } }}
            >
              EduCode
            </Typography>
          </Box>

          {/* DESKTOP NAV */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}>
            {NAV_LINKS.map(link => (
              <Button
                key={link.to}
                component={Link}
                to={link.to}
                sx={{
                  color: "white",
                  fontWeight: isActive(link.to) ? 700 : 400,
                  borderBottom: isActive(link.to) ? "2px solid white" : "2px solid transparent",
                  borderRadius: 0,
                  px: 2,
                  pb: "4px",
                  transition: "all 0.2s",
                  "&:hover": { borderBottomColor: "rgba(255,255,255,0.6)" }
                }}
              >
                {link.label}
              </Button>
            ))}

            {user ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: 2 }}>
                <Avatar
                  sx={{
                    width: 32, height: 32,
                    bgcolor: "rgba(255,255,255,0.25)",
                    fontSize: 14, fontWeight: 700
                  }}
                >
                  {user.name?.[0]?.toUpperCase()}
                </Avatar>
                <Typography color="white" fontSize={14} fontWeight={600}>
                  {user.name}
                </Typography>
                <Button
                  onClick={handleLogout}
                  sx={{
                    ml: 1, color: "white",
                    border: "1px solid rgba(255,255,255,0.4)",
                    borderRadius: 2,
                    px: 2, py: 0.5, fontSize: 13,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.15)" }
                  }}
                >
                  Logout
                </Button>
              </Box>
            ) : (
              <Box sx={{ display: "flex", gap: 1, ml: 2 }}>
                <Button
                  component={Link} to="/login"
                  sx={{
                    color: "white", border: "1px solid rgba(255,255,255,0.4)",
                    borderRadius: 2, px: 2, fontSize: 13,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.15)" }
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link} to="/signup"
                  sx={{
                    bgcolor: "white", color: "#1E3A8A",
                    borderRadius: 2, px: 2, fontSize: 13, fontWeight: 700,
                    "&:hover": { bgcolor: "#E0F2FE" }
                  }}
                >
                  Sign Up
                </Button>
              </Box>
            )}
          </Box>

          {/* MOBILE HAMBURGER */}
          <IconButton
            color="inherit"
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* ── MOBILE DRAWER ──────────────────────────────── */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 260 } }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography fontWeight={800} color="#1E3A8A">EduCode Hub</Typography>
          <IconButton onClick={() => setOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <Divider />

        {user && (
          <Box sx={{ px: 2, py: 1.5, bgcolor: "#EFF6FF", display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar sx={{ bgcolor: "#2563EB", width: 36, height: 36, fontSize: 14 }}>
              {user.name?.[0]?.toUpperCase()}
            </Avatar>
            <Box>
              <Typography fontWeight={700} fontSize={14}>{user.name}</Typography>
              <Typography fontSize={12} color="text.secondary">{user.email}</Typography>
            </Box>
          </Box>
        )}

        <Divider />

        <List>
          {NAV_LINKS.map(link => (
            <ListItemButton
              key={link.to}
              component={Link}
              to={link.to}
              selected={isActive(link.to)}
              onClick={() => setOpen(false)}
              sx={{ "&.Mui-selected": { bgcolor: "#EFF6FF", color: "#1E40AF" } }}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>

        <Divider />

        <List>
          {user ? (
            <ListItemButton onClick={handleLogout} sx={{ color: "#DC2626" }}>
              <ListItemText primary="Logout" />
            </ListItemButton>
          ) : (
            <>
              <ListItemButton component={Link} to="/login" onClick={() => setOpen(false)}>
                <ListItemText primary="Login" />
              </ListItemButton>
              <ListItemButton component={Link} to="/signup" onClick={() => setOpen(false)}>
                <ListItemText primary="Sign Up" />
              </ListItemButton>
            </>
          )}
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;