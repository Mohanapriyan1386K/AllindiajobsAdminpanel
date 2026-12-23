import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Box, Button, Typography } from "@mui/material";
import Sidebar from "./Sidebar";
import { signOut } from "../Services/adminData";
import { useDispatch } from "react-redux";
import { openModal } from "../Redux/Reducers/modalSlice";
import MainLayoutWrapper from "../Component/MainLayoutWrapper";
import { MenuItem } from "./MenuItem";

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const width = collapsed ? 76 : 250;
  const location = useLocation();
  const title = MenuItem.find((item) => location.pathname === item.path)?.title || "Overview";
  let user = {};
  try { user = JSON.parse(localStorage.getItem("adminUser") || "{}"); } catch {}
  const logout = () =>
    dispatch(
      openModal({
        title: "Logout",
        component: "CONFIRMATION_MODAL",
        maxWidth: "xs",
        props: {
          message: "Are you sure you want to logout?",
          confirmText: "Logout",
          onConfirm: () => {
            signOut();
            navigate("/", { replace: true });
          },
        },
      }),
    );
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f6f8fb" }}>
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((value) => !value)}
      />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          ml: { xs: 0, md: `${width}px` },
          transition: "margin .25s ease",
        }}
      >
        <Box
          component="nav"
          sx={{
            height: 72,
            px: { xs: 2, md: 4 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "white",
            borderBottom: "1px solid #e5ebf2",
            position: "sticky",
            top: 0,
            zIndex: 5,
          }}
        >
          <Box sx={{ pl: { xs: 6, md: 0 }, fontSize: 18, fontWeight: 700, color: "#172B3A" }}>
            {title}
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                display: { xs: "none", sm: "block" },
                color: "#6b7f8c",
                fontSize: 14,
              }}
            >
              All India Jobs
            </Box>
            <Avatar src={user.photoUrl} sx={{ width: 32, height: 32, bgcolor: "primary.main" }}>{user.name?.[0] || "A"}</Avatar>
            <Button size="small" variant="outlined" onClick={logout}>
              Logout
            </Button>
          </Box>
        </Box>
        <MainLayoutWrapper>
          <Outlet />
        </MainLayoutWrapper>
      </Box>
    </Box>
  );
}
