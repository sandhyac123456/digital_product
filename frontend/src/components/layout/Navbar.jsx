

import { useState, useEffect } from "react";
import { getStoreSettings } from "../../services/storeSettingsService";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";

import useCartStore from "../../stores/cartStore";
import useAuthStore from "../../stores/authStore";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [storeSettings, setStoreSettings] = useState({
    storeName: "DigitalMarket",
    storeLogo: "",
  });

  const totalItems = useCartStore((state) => state.getTotalItems());
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStoreSettings = async () => {
      try {
        const response = await getStoreSettings();

        if (response.success && response.settings) {
          setStoreSettings({
            storeName: response.settings.storeName || "DigitalMarket",
            storeLogo: response.settings.storeLogo || "",
          });
        }
      } catch (error) {
        console.error("Failed to fetch store settings:", error);
      }
    };

    fetchStoreSettings();

    window.addEventListener("store-settings-updated", fetchStoreSettings);

    return () => {
      window.removeEventListener("store-settings-updated", fetchStoreSettings);
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate("/");
  };

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const displayName =
    user?.name || user?.email?.split("@")[0] || "Account";

 const roles = user?.roles || [];

const dashboardPath = roles.includes("admin")
  ? "/admin/dashboard"
  : roles.includes("seller")
  ? "/seller/dashboard"
  : "/customer/myaccount";

  // Profile path according to user role
const profilePath = roles.includes("admin")
  ? "/admin/dashboard"
  : roles.includes("seller")
  ? "/seller/profile"
  : "/customer/myaccount";

  // Desktop Navigation Styling
  const navClass = ({ isActive }) =>
    `flex items-center gap-1 whitespace-nowrap py-2 text-[14px] font-medium transition-colors duration-200 ${
      isActive
        ? "text-zinc-950"
        : "text-zinc-600 hover:text-zinc-950"
    }`;

  // Mobile Navigation Styling
  const mobileNavClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-zinc-100 text-zinc-950"
        : "text-zinc-700 hover:bg-zinc-50"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white">

      {/* Main Navbar */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid h-[76px] grid-cols-[1fr_auto_1fr] items-center">

          {/* ================= LOGO ================= */}
          <Link
            to="/"
            onClick={handleNavClick}
            className="flex min-w-0 items-center justify-self-start"
          >
            {storeSettings.storeLogo ? (
              <img
                src={storeSettings.storeLogo}
                alt={storeSettings.storeName}
                className="h-12 w-auto max-w-[220px] object-contain"
              />
            ) : (
              <span className="truncate text-[27px] font-bold tracking-tight text-zinc-950">
                {storeSettings.storeName}
                <span className="text-rose-500">.</span>
              </span>
            )}
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}
          <nav className="hidden items-center gap-9 lg:flex">
            <NavLink to="/products" className={navClass}>
              Products
              <ChevronDown size={13} />
            </NavLink>

            <NavLink to="/categories" className={navClass}>
              Categories
            </NavLink>

            <NavLink to="/pricing" className={navClass}>
              Pricing
            </NavLink>
          </nav>

          {/* ================= DESKTOP RIGHT ACTIONS ================= */}
          <div className="hidden items-center justify-end gap-3 lg:flex">

            {/* Cart */}
            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition hover:bg-zinc-50"
            >
              <ShoppingBag size={18} />

              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#4A2530] px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {!isAuthenticated ? (
              <>
                {/* Sign In */}
                <Link
                  to="/login"
                  className="whitespace-nowrap rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
                >
                  Sign in
                </Link>

                {/* Sign Up */}
                <Link
                  to="/register"
                  className="whitespace-nowrap rounded-lg bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                {/* Profile */}
                <Link
                  to={profilePath}
                  className="whitespace-nowrap rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
                >
                  Profile
                </Link>

                {/* Dashboard */}
                <Link
  to={dashboardPath}
  className="whitespace-nowrap rounded-lg bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
>
  Dashboard
</Link>
              </>
            )}
          </div>

          {/* ================= MOBILE CONTROLS ================= */}
          <div className="flex items-center justify-self-end gap-1.5 lg:hidden">

            {/* Mobile Cart */}
            <Link
              to="/cart"
              onClick={handleNavClick}
              aria-label="Shopping Cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-zinc-100"
            >
              <ShoppingBag size={19} />

              {totalItems > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#4A2530] px-1 text-[10px] font-semibold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-zinc-100"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="border-t border-zinc-200 bg-white px-5 pb-5 pt-3 lg:hidden">

          {/* Navigation Links */}
          <div className="space-y-1">
            <NavLink
              to="/products"
              className={mobileNavClass}
              onClick={handleNavClick}
            >
              Products
            </NavLink>

            <NavLink
              to="/categories"
              className={mobileNavClass}
              onClick={handleNavClick}
            >
              Categories
            </NavLink>

            <NavLink
              to="/pricing"
              className={mobileNavClass}
              onClick={handleNavClick}
            >
              Pricing
            </NavLink>
          </div>

          {/* Mobile Account Actions */}
          <div className="mt-4 border-t border-zinc-100 pt-4">

            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-3">

                {/* Sign In */}
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="rounded-lg border border-zinc-200 px-4 py-2.5 text-center text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
                >
                  Sign in
                </Link>

                {/* Sign Up */}
                <Link
                  to="/register"
                  onClick={handleNavClick}
                  className="rounded-lg bg-[#4A2530] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#351923]"
                >
                  Sign Up
                </Link>

              </div>
            ) : (
              <div className="space-y-3">

                {/* User Info */}
                <Link
                  to={profilePath}
                  onClick={handleNavClick}
                  className="flex items-center gap-3 rounded-lg bg-zinc-50 px-3 py-3 transition hover:bg-zinc-100"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-zinc-200">
                    <User size={17} className="text-zinc-700" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Profile</p>
                    <p className="truncate text-sm font-medium text-zinc-900">
                      {displayName}
                    </p>
                  </div>
                </Link>

                {/* Dashboard */}
                <Link
                  to={dashboardPath}
                  onClick={handleNavClick}
                  className="block rounded-lg bg-[#4A2530] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#351923]"
                >
                  Dashboard
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
                >
                  <LogOut size={16} />
                  Logout
                </button>

              </div>
            )}
          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
