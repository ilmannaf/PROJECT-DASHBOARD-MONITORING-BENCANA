import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated } from "../services/authService";

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const rawToken = localStorage.getItem("adminToken");

  if (!isAuthenticated("admin")) {
    const target = rawToken ? "/admin/login?expired=1" : "/admin/login";
    return <Navigate to={target} replace state={{ from: location.pathname }} />;
  }

  return children;
}
