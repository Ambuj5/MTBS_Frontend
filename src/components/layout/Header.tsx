import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Divider,
  Chip,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import MovieIcon from "@mui/icons-material/Movie"; 
import LocationOnIcon from "@mui/icons-material/LocationOn";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Logo from "../../../public/logo.png";

import { useSelector } from "react-redux";
import { selectBooking } from "@/store/booking";

import { ROUTES } from "@/constants";

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { selectedCity } = useSelector(selectBooking);

  const navItems = [
    { label: "All Movies", path: ROUTES.MOVIES, icon: <MovieIcon /> },
  ];

  const handleNav = (path: string) => {
    navigate(path);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar position="sticky" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          {/* Logo */}
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            onClick={() => navigate(ROUTES.HOME)}
          >
            <Box
              component="img"
              src={Logo}
              alt="CineBook Logo"
              sx={{
                width: 56, 
                height: 56, 
                mr: 2, 
                objectFit: "contain",
                transition: "transform 0.2s ease, filter 0.2s ease",
                filter: "drop-shadow(0 0 8px rgba(255,180,100,0.4))",
                "&:hover": {
                  transform: "scale(1.06)",
                  filter: "drop-shadow(0 0 14px rgba(255,180,100,0.65))",
                },
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              CineBook
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  color="inherit"
                  onClick={() => handleNav(item.path)}
                  sx={{
                    px: 2,
                    color:
                      location.pathname === item.path
                        ? "primary.main"
                        : "text.secondary",
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Right Actions */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Chip
              icon={<LocationOnIcon />}
              label={selectedCity?.name || "Select City"}
              deleteIcon={<KeyboardArrowDownIcon />}
              onDelete={() => handleNav(ROUTES.LOCATION_SELECT)}
              onClick={() => handleNav(ROUTES.LOCATION_SELECT)}
              sx={{ cursor: "pointer" }}
            />

            <IconButton onClick={() => navigate(ROUTES.QR_VERIFICATION)} color="inherit">
              <QrCodeScannerIcon />
            </IconButton>

            {isMobile && (
              <IconButton onClick={() => setDrawerOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
          }}
        >
          <Typography variant="h6">Menu</Typography>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider />

        <List>
          {navItems.map((item) => (
            <ListItemButton
              key={item.path}
              onClick={() => handleNav(item.path)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
};
