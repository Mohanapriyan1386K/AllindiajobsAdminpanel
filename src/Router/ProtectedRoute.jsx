import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthenticated } from "../Services/adminData";

export default function ProtectedRoute() {
  const location = useLocation();
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace state={{ from: location }} />
  );
}
