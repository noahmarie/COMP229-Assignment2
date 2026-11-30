import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Any signed-in user
export function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  return children;
}

// Admin only
export function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
}
