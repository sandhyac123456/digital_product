
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuthStore from "../../stores/authStore";

function ProtectedRoute({
  adminOnly = false,
  sellerOnly = false,
  customerOnly = false,
  sellerOrCustomer = false,
}) {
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
        <p className="text-gray-600">
          Checking authentication...
        </p>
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

  const roles = user?.roles || [];

  if (adminOnly && !roles.includes("admin")) {
    return <Navigate to="/" replace />;
  }

  if (sellerOnly && !roles.includes("seller")) {
    return <Navigate to="/" replace />;
  }

  if (customerOnly && !roles.includes("customer")) {
    return <Navigate to="/" replace />;
  }

  if (
    sellerOrCustomer &&
    !roles.includes("seller") &&
    !roles.includes("customer")
  ) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
