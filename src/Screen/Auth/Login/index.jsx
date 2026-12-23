import { useState } from "react";
import { useFormik } from "formik";
import { Alert, Box, Paper, Typography } from "@mui/material";
import WorkOutlineRounded from "@mui/icons-material/WorkOutlineRounded";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import api from "../../../Api/api";
import { isAuthenticated } from "../../../Services/adminData";
import ReusableInput from "../../../Component/ReusableInput";
import ReusableButton from "../../../Component/ReusableButton";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  if (isAuthenticated()) return <Navigate to="/admin/dashboard" replace />;
  const formik = useFormik({
    initialValues: { email: "superadmin@gmail.com", password: "Mohan13@86Mohan" },
    validate: ({ email, password }) => {
      const e = {};
      if (!email) e.email = "Email is required";
      else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email";
      if (!password) e.password = "Password is required";
      return e;
    },
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      try {
        const response = await api.post("/admin/auth/login", values);
        const result = response.data?.data;
        if (!result?.token || !result?.user)
          throw new Error("Invalid login response");
        localStorage.setItem("acesstoken", result.token);
        localStorage.setItem("adminUser", JSON.stringify(result.user));
        localStorage.removeItem("firebaseRefreshToken");
        navigate(location.state?.from?.pathname || "/admin/dashboard", {
          replace: true,
        });
      } catch (e) {
        setError(e.response?.data?.message || e.message || "Unable to sign in");
      } finally {
        setSubmitting(false);
      }
    },
  });
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        p: 2,
          background:
          "radial-gradient(circle at 12% 12%, rgba(167,139,250,.28), transparent 34%), radial-gradient(circle at 90% 85%, rgba(196,181,253,.3), transparent 32%), linear-gradient(145deg,#f8f7fc,#eff1f8)",
      }}
    >
      <Paper
        component="form"
        onSubmit={formik.handleSubmit}
        sx={{
          width: "100%",
          maxWidth: 440,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          border: "1px solid #eaedf0",
          boxShadow: "0 24px 70px rgba(23,43,58,.09)",
          background: "rgba(255,255,255,.72)",
          backdropFilter: "blur(22px)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.3, mb: 5 }}>
          <Box
            sx={{
              display: "grid",
              placeItems: "center",
              width: 42,
              height: 42,
              borderRadius: 2,
              bgcolor: "primary.main",
              color: "white",
            }}
          >
            <WorkOutlineRounded />
          </Box>
          <Box>
            <Typography fontWeight={800} color="#192c3a">
              All India Jobs
            </Typography>
            <Typography variant="caption" color="text.secondary">
              ADMIN CONSOLE
            </Typography>
          </Box>
        </Box>
        <Typography variant="h4" fontWeight={750}>
          Admin sign in
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
          Use your admin email and password.
        </Typography>
        <ReusableInput
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email ? formik.errors.email : ""}
          required
          sx={{ mb: 2 }}
        />
        <ReusableInput
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password ? formik.errors.password : ""}
          required
          sx={{ mb: 2 }}
        />
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <ReusableButton
          title={formik.isSubmitting ? "Signing in…" : "Sign in"}
          type="submit"
          loading={formik.isSubmitting}
        />
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 2.5, textAlign: "center" }}
        >
          Admin access only. Mobile users continue to sign in with Google in the
          app.
        </Typography>
      </Paper>
    </Box>
  );
}
