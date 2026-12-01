
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminRoute from "./AdminRoute";
import PublicLayout from "../components/layout/PublicLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

import Home from "../pages/public/Home";
import Products from "../pages/public/Products";
import ProductDetails from "../pages/public/ProductDetails";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import VerifyResetOtp from "../pages/auth/VerifyResetOtp";

import Cart from "../pages/customer/Cart";
import Checkout from "../pages/customer/Checkout";
import MyAccount from "../pages/customer/MyAccount";
import MyOrders from "../pages/customer/MyOrders";
import MyDownloads from "../pages/customer/MyDownloads";
import OrderDetails from "../pages/customer/OrderDetails";
import Categories from "../pages/public/Categories";
import PaymentSuccess from "../pages/customer/PaymentSuccess";
import SellerDashboard from "../pages/user/SellerDashboard";
import SellerProducts from "../pages/user/SellerProducts";

import Store from "../pages/public/Store";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Layout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/categories" element={<Categories />} />

{/* Protected Customer Routes */}
<Route element={<ProtectedRoute />}>
  <Route path="/checkout" element={<Checkout />} />
   <Route
    path="/payment-success"
    element={<PaymentSuccess />}
  />
  <Route
    path="/customer/myaccount"
    element={<MyAccount />}
  />

  <Route
    path="/my-orders"
    element={<MyOrders />}
  />

  <Route
    path="/my-orders/:orderId"
    element={<OrderDetails />}
  />

  <Route
    path="/my-downloads"
    element={<MyDownloads />}
  />
</Route>
        </Route>

         <Route path="/admin/*" element={<AdminRoute />} />

        {/* Seller route */}
<Route element={<ProtectedRoute />}>
  <Route path="/seller/dashboard" element={<SellerDashboard />} />
   <Route path="/seller/products" element={<SellerProducts />} />
</Route>

{/* Public Store Route */}
<Route path="/digitalstore" element={<Store />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-reset-otp" element={<VerifyResetOtp />} />
      </Routes>
      <ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop
  closeOnClick
  pauseOnHover
  draggable
  theme="light"
/>
    </BrowserRouter>
  );
}

export default AppRoutes;
