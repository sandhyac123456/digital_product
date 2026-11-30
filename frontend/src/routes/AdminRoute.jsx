
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/common/ProtectedRoute";

import AdminLayout from "../components/layout/AdminLayout";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageCategories from "../pages/admin/ManageCategories";
import ManageProducts from "../pages/admin/ManageProducts";
import AddProduct from "../pages/admin/AddProduct";
import EditProduct from "../pages/admin/EditProduct";
import ManageOrders from "../pages/admin/ManageOrders";
import OrderDetails from "../pages/admin/OrderDetails";

import AdminProfile from "../pages/admin/AdminProfile";
import AdminSettings from "../pages/admin/AdminSettings";
import ProductLibrary from "../pages/admin/ProductLibrary";

function AdminRoute() {
  return (
    <Routes>
      <Route element={<ProtectedRoute adminOnly />}>
        <Route element={<AdminLayout />}>

          {/* Default Admin Page */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* Dashboard */}
          <Route path="dashboard" element={<AdminDashboard />} />

          {/* Products */}
          <Route path="products" element={<ManageProducts />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
            {/* Product Library */}
<Route
  path="product-library"
  element={<ProductLibrary />}
/>

          {/* Categories */}
          <Route path="categories" element={<ManageCategories />} />

          {/* Orders */}
          <Route path="orders" element={<ManageOrders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />

          {/* Admin Profile */}
          <Route path="profile" element={<AdminProfile />} />

          {/* Admin Settings */}
          <Route path="settings" element={<AdminSettings />} />

        </Route>
      </Route>
    </Routes>
  );
}

export default AdminRoute;
