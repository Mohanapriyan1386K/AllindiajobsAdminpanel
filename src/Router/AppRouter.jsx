import { Suspense, lazy } from "react";
import { Box, CircularProgress } from "@mui/material";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../Layout/MainLayout";
import Dashboard from "../Screen/Dashboard/Dashboard";
import JobsPage from "../Screen/Jobs";
import CompaniesPage from "../Screen/Companies";
import CategoriesPage from "../Screen/Categories";
import IndustriesPage from "../Screen/Industries";
import UsersPage from "../Screen/Users";
import AuditLogsPage from "../Screen/AuditLogs";
import AdminAccountsPage from "../Screen/AdminAccounts";
import PaymentsPage from "../Screen/Payments";
import PremiumSettingsPage from "../Screen/PremiumSettings";
import BannersPage from "../Screen/Banners";

const Login = lazy(() => import("../Screen/Auth/Login"));
const Loading = () => (
  <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
    <CircularProgress />
  </Box>
);


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<Loading />}>
        <Login />
      </Suspense>
    ),
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/admin",
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "dashboard", element: <Dashboard /> },
          { path: "jobs", element: <JobsPage /> },
          { path: "companies", element: <CompaniesPage /> },
          { path: "categories", element: <CategoriesPage /> },
          { path: "industries", element: <IndustriesPage /> },
          { path: "users", element: <UsersPage /> },
          { path: "audit-logs", element: <AuditLogsPage /> },
          { path: "admins", element: <AdminAccountsPage /> },
          { path: "payments", element: <PaymentsPage /> },
          { path: "premium", element: <PremiumSettingsPage /> },
          { path: "banners", element: <BannersPage /> },
          { path: "*", element: <Navigate to="/admin/dashboard" replace /> },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
