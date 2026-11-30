import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuthStore from "../../stores/authStore";

function ProtectedRoute({ adminOnly = false }) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const loading = useAuthStore(
    (state) => state.loading
  );

  const user = useAuthStore(
    (state) => state.user
  );

  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Checking authentication...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Admin protection
  if (adminOnly && user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;