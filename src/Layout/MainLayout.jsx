import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Box, Button, Typography } from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";
import { motion, useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();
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
    <Box sx={{ minHeight: "100vh", background: "radial-gradient(ellipse at 8% 0%, rgba(196,181,253,.22), transparent 35%), radial-gradient(ellipse at 90% 18%, rgba(221,214,254,.25), transparent 32%), linear-gradient(145deg,#f8f7fc 0%,#f0f2f9 100%)", backgroundAttachment: "fixed" }}>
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
            bgcolor: "rgba(255,255,255,.68)",
            backdropFilter: "blur(18px)",
            borderBottom: "1px solid rgba(255,255,255,.8)",
            boxShadow: "0 8px 30px rgba(45,35,75,.045)",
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
            <Button size="small" variant="outlined" startIcon={<LockResetIcon />} onClick={() => dispatch(openModal({ title: "Change password", component: "CHANGE_ADMIN_PASSWORD", maxWidth: "sm" }))}>
              Change password
            </Button>
            <Button size="small" variant="outlined" onClick={logout}>
              Logout
            </Button>
          </Box>
        </Box>
        <MainLayoutWrapper>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </MainLayoutWrapper>
      </Box>
    </Box>
  );
}
