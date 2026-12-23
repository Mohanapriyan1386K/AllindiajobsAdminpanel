import { useState } from "react";
import {
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Menu as MenuIcon,
  ChevronLeft,
  WorkOutlineRounded,
} from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import { MenuItem } from "./MenuItem";
import { theme as appTheme } from "../Constent/Theme";

const width = 252;
export default function Sidebar({ collapsed, onToggleCollapse }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("adminUser") || "{}");
  } catch {}
  const items = MenuItem.filter(
    (item) => !item.superAdmin || user.role === "super_admin",
  );
  const content = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "rgba(255,255,255,.72)",
        backdropFilter: "blur(22px)",
        borderRight: "1px solid rgba(255,255,255,.85)",
        boxShadow: "8px 0 32px rgba(44,32,82,.045)",
      }}
    >
      <Box
        sx={{
          height: 72,
          px: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.3,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            display: "grid",
            placeItems: "center",
            borderRadius: 2,
            color: "#fff",
            bgcolor: "primary.main",
          }}
        >
          <WorkOutlineRounded fontSize="small" />
        </Box>
        {!collapsed && (
          <Box>
            <Typography fontWeight={800} color="#192c3a" fontSize={14}>
              All India Jobs
            </Typography>
            {/* <Typography color="text.secondary" fontSize={10} letterSpacing={1}>
              ADMIN CONSOLE
            </Typography> */}
          </Box>
        )}
        <IconButton
          size="small"
          onClick={onToggleCollapse}
          sx={{ ml: "auto", display: { xs: "none", md: "inline-flex" } }}
        >
          <ChevronLeft
            sx={{ transform: collapsed ? "rotate(180deg)" : "none" }}
          />
        </IconButton>
      </Box>
      <List sx={{ px: 1.2, pt: 2, flex: 1 }}>
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            {({ isActive }) => (
              <Tooltip title={collapsed ? item.title : ""} placement="right">
                <ListItemButton
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    minHeight: 46,
                    borderRadius: 2,
                    mb: 0.65,
                    justifyContent: collapsed ? "center" : "initial",
                    color: isActive ? "primary.main" : "#64748b",
                    bgcolor: isActive ? "rgba(237,233,254,.78)" : "transparent",
                    border: isActive
                      ? "1px solid rgba(167,139,250,.22)"
                      : "1px solid transparent",
                    boxShadow: isActive
                      ? "inset 3px 0 0 #6D28D9, 0 5px 16px rgba(109,40,217,.075)"
                      : "none",
                    "&:hover": {
                      bgcolor: appTheme.sidebarHovercolor,
                      transform: "translateX(2px)",
                    },
                    transition: "all .18s ease",
                  }}
                >
                  <ListItemIcon
                    sx={{ minWidth: collapsed ? 0 : 38, color: "inherit" }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.title}
                      slotProps={{
                        primary: {
                          fontSize: 13,
                          fontWeight: isActive ? 700 : 550,
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            )}
          </NavLink>
        ))}
      </List>
      {!collapsed && (
        <Box sx={{ px: 2, py: 2, borderTop: "1px solid #edf0f3" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
            <Avatar
              src={user.photoUrl}
              sx={{ width: 34, height: 34, bgcolor: "primary.main" }}
            >
              {user.name?.[0] || "A"}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography noWrap fontSize={12} fontWeight={700}>
                {user.name || "Admin"}
              </Typography>
              <Typography noWrap fontSize={11} color="text.secondary">
                {user.email || ""}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
  const hideScrollbar = {
    overflowY: "auto",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    "&::-webkit-scrollbar": { display: "none", width: 0, height: 0 },
  };
  return (
    <>
      <IconButton
        onClick={() => setMobileOpen(true)}
        sx={{
          position: "fixed",
          top: 14,
          left: 12,
          zIndex: 1201,
          display: { xs: "inline-flex", md: "none" },
          bgcolor: "rgba(255,255,255,.82)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 6px 20px rgba(35,25,70,.12)",
        }}
      >
        <MenuIcon />
      </IconButton>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width,
            background: "transparent",
            border: 0,
            ...hideScrollbar,
          },
        }}
      >
        {content}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: collapsed ? 76 : width,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: collapsed ? 76 : width,
            boxSizing: "border-box",
            border: 0,
            background: "transparent",
            transition: "width .2s",
            ...hideScrollbar,
          },
        }}
      >
        {content}
      </Drawer>
    </>
  );
}
