import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminRoute from "./AdminRoute";
import PublicLayout from "../components/layout/PublicLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Home from "../pages/public/Home";
import Products from "../pages/public/Products";
import ProductDetails from "../pages/public/ProductDetails";
import Categories from "../pages/public/Categories";
import Store from "../pages/public/Store";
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
import PaymentSuccess from "../pages/customer/PaymentSuccess";
import SellerDashboard from "../pages/user/SellerDashboard";
import SellerProducts from "../pages/user/SellerProducts";
import CreateStore from "../pages/user/CreateStore";
import SellerProfile from "../pages/user/SellerProfile";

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
        </Route>

        {/* Customer Routes */}
        <Route element={<ProtectedRoute customerOnly />}>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />

          <Route path="/customer/myaccount" element={<MyAccount />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/my-orders/:orderId" element={<OrderDetails />} />
          <Route path="/my-downloads" element={<MyDownloads />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/*" element={<AdminRoute />} />

        {/* Create Store */}
        <Route element={<ProtectedRoute customerOnly />}>
          <Route path="/create-store" element={<CreateStore />} />
        </Route>

        {/* Seller Dashboard - Seller Only */}
        <Route element={<ProtectedRoute sellerOnly />}>
          <Route path="/seller/dashboard" element={<SellerDashboard />} />
        </Route>

        {/* Seller Profile - Seller Only */}
        <Route element={<ProtectedRoute sellerOnly />}>
          <Route path="/seller/profile" element={<SellerProfile />} />
        </Route>

        {/* Seller Only Routes */}
        <Route element={<ProtectedRoute sellerOnly />}>
          <Route path="/seller/products" element={<SellerProducts />} />
        </Route>

        {/* Store-specific Customer Routes */}
        <Route element={<ProtectedRoute customerOnly />}>
          <Route path="/store/:slug/checkout" element={<Checkout />} />

          <Route
            path="/store/:slug/payment-success"
            element={<PaymentSuccess />}
          />

          <Route path="/store/:slug/my-account" element={<MyAccount />} />

          <Route path="/store/:slug/my-orders" element={<MyOrders />} />

          <Route
            path="/store/:slug/my-orders/:orderId"
            element={<OrderDetails />}
          />

          <Route path="/store/:slug/my-downloads" element={<MyDownloads />} />
        </Route>

        {/* Public Store Routes */}
        <Route path="/store/:slug" element={<Store />} />
        <Route
          path="/store/:slug/products/:productSlug"
          element={<ProductDetails />}
        />
        <Route path="/store/:slug/cart" element={<Cart />} />

        {/* Authentication Routes */}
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
