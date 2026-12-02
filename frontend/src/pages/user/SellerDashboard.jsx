
import React, { useState, useEffect, useRef } from "react";
import { getSellerOrders } from "../../services/sellerService";
import {
  LayoutDashboard,
  Store,
  Package,
  ShoppingCart,
  Download,
  User,
  BarChart3,
  Wallet,
  Ticket,
  Settings,
  Menu,
  X,
  ExternalLink,
  Search,
  Bell,
  Plus,
  Copy,
  Eye,
  ArrowRight,
  CheckCircle2,
  Circle,
  Image as ImageIcon,
  Pencil,
  ChevronDown,
  Check,
  UserRound,
  Info,
  Coins,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import SellerProducts from "./SellerProducts";
import AddProduct from "../admin/AddProduct";
import MyAccount from "../customer/MyAccount";
import useAuthStore from "../../stores/authStore";

const menuItems = [
  { name: "Home", icon: LayoutDashboard },
  { name: "My Products", icon: Package},
  { name: "Orders", icon: ShoppingCart },
  { name: "My Downloads", icon: Download },
  // { name: "Profile", icon: User },
  { name: "Analytics", icon: BarChart3 },
  { name: "Earnings", icon: Wallet },
  { name: "Coupons", icon: Ticket },
 
];

export default function SellerDashboard() {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeOrderTab, setActiveOrderTab] = useState("All");
const [orderSearch, setOrderSearch] = useState("");
const [orders, setOrders] = useState([]);
const [ordersLoading, setOrdersLoading] = useState(false);
const [ordersError, setOrdersError] = useState("");
const [ordersPage, setOrdersPage] = useState(1);
const [ordersPagination, setOrdersPagination] = useState(null);
const [ordersTotal, setOrdersTotal] = useState(0);
const navigate = useNavigate();
const logout = useAuthStore((state) => state.logout);
const user = useAuthStore((state) => state.user);
const storeName = "DigitalStore";
const storeSlug = "digitalstore";
const [showCopyToast, setShowCopyToast] = useState(false);
// Profile dropdown state
const [profileMenuOpen, setProfileMenuOpen] = useState(false);
const profileMenuRef = useRef(null);
// Apne actual store route ke according URL
const storeUrl = `${window.location.origin}/${storeSlug}`;
const displayName =
  user?.name || user?.fullName || user?.email?.split("@")[0] || "Seller";

const userInitial = displayName.charAt(0).toUpperCase();

const filteredOrders = orders.filter((order) => {
  // 1. Tab filter
  const matchesTab =
    activeOrderTab === "All" ||
    (activeOrderTab === "Completed" && order.paymentStatus === "paid") ||
    (activeOrderTab === "Awaiting payment" && order.paymentStatus === "pending") ||
    (activeOrderTab === "Abandoned" && order.orderStatus === "abandoned") ||
    (activeOrderTab === "Refunded" && order.paymentStatus === "refunded");

  // 2. Search filter
  const search = orderSearch.toLowerCase().trim();

  const matchesSearch =
    !search ||
    String(order._id || "").toLowerCase().includes(search) ||
    String(order.customerName || "").toLowerCase().includes(search) ||
    String(order.productName || "").toLowerCase().includes(search);

  return matchesTab && matchesSearch;
});

const fetchSellerOrders = async () => {
  try {
    setOrdersLoading(true);
    setOrdersError("");

    const statusMap = {
      All: "all",
      Completed: "completed",
      "Awaiting payment": "pending",
      Abandoned: "abandoned",
      Refunded: "refunded",
    };

    const response = await getSellerOrders({
      page: ordersPage,
      limit: 10,
      status: statusMap[activeOrderTab],
      search: orderSearch,
    });

    setOrders(response.orders || []);
    setOrdersPagination(response.pagination || null);
setOrdersTotal(response.pagination?.totalOrders || 0);
  } catch (error) {
    console.error("Seller orders fetch error:", error);

    setOrdersError(
      error.response?.data?.message || "Failed to load orders."
    );
  } finally {
    setOrdersLoading(false);
  }
};

useEffect(() => {
  fetchSellerOrders();
}, [ordersPage, activeOrderTab, orderSearch]);

// Close profile dropdown when clicking outside
useEffect(() => {
  const handleClickOutside = (e) => {
    if (
      profileMenuRef.current &&
      !profileMenuRef.current.contains(e.target)
    ) {
      setProfileMenuOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

// ================= LOGOUT =================
const handleLogout = async () => {
  await logout();
  navigate("/");
};

const handleCopyStoreLink = async () => {
  try {
    await navigator.clipboard.writeText(storeUrl);
    setShowCopyToast(true);

    setTimeout(() => {
      setShowCopyToast(false);
    }, 3000);
  } catch (error) {
    console.error("Failed to copy store link:", error);
  }
};

// ================= VIEW STORE =================
const handleViewStore = () => {
  window.open(
    `${window.location.origin}/${storeSlug}`,
    "_blank",
    "noopener,noreferrer"
  );
};

  const handleMenuClick = (name) => {
  setActiveMenu(name);
  setShowAddProduct(false);
  setSidebarOpen(false);
};

  return (
    <div className="flex h-screen overflow-hidden bg-[#faf9f8] text-[#241b1d]">

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50
        flex w-[252px] flex-col border-r border-[#e8e2df] bg-white
        transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >

        {/* SIDEBAR HEADER */}
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#e8e2df] px-5">

          <h1 className="text-2xl font-bold tracking-tight text-[#241b1d]">
            Digital<span className="text-[#4A2530]">Store</span>
            <span className="text-[#4A2530]">.</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-[#f6f3f1] hover:text-[#241b1d] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* SIDEBAR SCROLL */}
        <div className="seller-sidebar-scroll flex-1 overflow-y-auto px-3 py-4">

          <div className="mb-3 px-1">
            <FeatureDropdown />
          </div>

          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b626b]">
            Workspace
          </p>

          {/* SIDEBAR MENU */}
          <nav className="space-y-1">

            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => handleMenuClick(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-all duration-150
                  ${
                    activeMenu === item.name
                      ? "bg-[#f5efed] font-semibold text-[#4A2530] ring-1 ring-[#e5d9d5]"
                      : "font-medium text-zinc-600 hover:bg-[#f6f3f1] hover:text-[#241b1d]"
                  }`}
                >
                  <Icon
                    size={18}
                    className={activeMenu === item.name ? "text-[#4A2530]" : "text-zinc-500"}
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}

          </nav>

        </div>

        {/* SIDEBAR BOTTOM */}
        <div className="shrink-0 space-y-2.5 border-t border-[#e8e2df] p-3">

          <button
            onClick={() => handleMenuClick("Settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-all duration-150 ${
              activeMenu === "Settings"
                ? "bg-[#f5efed] font-semibold text-[#4A2530] ring-1 ring-[#e5d9d5]"
                : "font-medium text-zinc-600 hover:bg-[#f6f3f1] hover:text-[#241b1d]"
            }`}
          >
            <Settings
              size={18}
              className={activeMenu === "Settings" ? "text-[#4A2530]" : "text-zinc-500"}
            />
            Settings
          </button>

          <div className="flex items-center justify-between rounded-xl border border-[#e8e2df] bg-[#faf9f8] px-3 py-2.5 text-xs">

            <span className="flex items-center gap-2 font-medium text-zinc-600">
              <Circle size={13} className="text-[#8b626b]" />
              Free plan
            </span>

            <button className="font-semibold text-[#4A2530] transition hover:text-[#351923]">
              Upgrade
            </button>
          </div>

 

        </div>

      </aside>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-zinc-950/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* MAIN AREA */}
      <div className="flex h-screen min-w-0 flex-1 flex-col">

        {/* TOPBAR */}
        <header
          className="flex h-[68px] shrink-0 items-center justify-between gap-3 border-b border-[#e8e2df] bg-white/95 px-4 backdrop-blur-md md:px-8"
        >

          {/* LEFT */}
          <div className="flex items-center gap-3">

            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#e8e2df] p-2 text-zinc-700 transition hover:bg-[#f6f3f1] lg:hidden"
            >
              <Menu size={20} />
            </button>

            {/* SEARCH */}
            <div
              className="hidden w-[240px] items-center gap-2.5 rounded-xl border border-zinc-200 bg-[#faf9f8] px-3.5 py-2 transition focus-within:border-[#4A2530] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#4A2530]/10 sm:flex md:w-[320px]"
            >
              <Search size={16} className="shrink-0 text-zinc-400" />

              <input
                type="text"
                placeholder="Search dashboard..."
                className="w-full bg-transparent text-sm text-[#241b1d] outline-none placeholder:text-zinc-400"
              />

              <span className="whitespace-nowrap rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-zinc-400">
                Ctrl K
              </span>
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2.5 sm:gap-3">

            <button
              onClick={handleViewStore}
              className="hidden items-center gap-2 rounded-xl border border-[#e5d9d5] bg-white px-3.5 py-2 text-sm font-medium text-[#241b1d] transition hover:border-[#c7aab0] hover:bg-[#f6f3f1] sm:flex"
            >
              <Store size={15} className="text-[#4A2530]" />
              View Store
              <ExternalLink size={13} className="text-zinc-400" />
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e8e2df] bg-white text-zinc-600 transition hover:bg-[#f6f3f1] hover:text-[#4A2530]">
              <Bell size={18} />
            </button>

            {/* Profile Dropdown */}
<div className="relative" ref={profileMenuRef}>
  <button
    onClick={() => setProfileMenuOpen((prev) => !prev)}
    className="flex items-center gap-2.5 rounded-xl border border-[#e8e2df] bg-[#faf9f8] py-1.5 pl-1.5 pr-2.5 text-sm transition hover:border-[#c7aab0] hover:bg-[#f6f3f1]"
  >
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4A2530] text-xs font-bold text-white">
      {userInitial}
    </div>

    <span className="hidden max-w-[120px] truncate font-medium text-[#241b1d] sm:block">
      {displayName}
    </span>

    <ChevronDown
      size={15}
      className={`hidden shrink-0 text-zinc-400 transition-transform sm:block ${
        profileMenuOpen ? "rotate-180" : ""
      }`}
    />
  </button>

  {/* Dropdown Menu */}
  {profileMenuOpen && (
    <div className="absolute right-0 top-full z-[100] mt-2 w-[200px] overflow-hidden rounded-xl border border-[#e5d9d5] bg-white shadow-xl">
      
      {/* User info header */}
      <div className="border-b border-zinc-100 px-4 py-3">
        <p className="truncate text-sm font-semibold text-[#241b1d]">
          {displayName}
        </p>
        <p className="mt-0.5 truncate text-xs text-zinc-500">
          {user?.email || ""}
        </p>
      </div>

      {/* Profile */}
      <button
        onClick={() => {
          setActiveMenu("Profile");
          setShowAddProduct(false);
          setProfileMenuOpen(false);
          setSidebarOpen(false);
        }}
        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-[#241b1d] transition hover:bg-[#f6f3f1]"
      >
        <User size={16} className="text-[#4A2530]" />
        Profile
      </button>

      {/* Logout */}
      <button
        onClick={() => {
          setProfileMenuOpen(false);
          handleLogout();
        }}
        className="flex w-full items-center gap-3 border-t border-zinc-100 px-4 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <LogOut size={16} />
        Logout
      </button>
    </div>
  )}
</div>

          </div>

        </header>

        {/* CONTENT AREA */}
        <div className="flex min-h-0 flex-1 overflow-hidden">

          {/* CENTER SCROLL AREA */}
          <main
            className="seller-main-scroll min-w-0 flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8"
          >

            {activeMenu === "Home" ? (

              <div className="mx-auto max-w-[1060px]">

                {/* GREETING */}
                <div className="mb-7 flex flex-wrap items-start justify-between gap-4">

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
                      Seller Workspace
                    </p>
                    <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#241b1d] md:text-3xl">
                      Good afternoon, Sandhya
                    </h1>

                    <p className="mt-1 text-sm text-zinc-500">
                      Tuesday, 1 December
                    </p>
                  </div>

                  <button
                    onClick={() => handleMenuClick("My Products")}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#351923]"
                  >
                    <Plus size={16} />
                    New Product
                  </button>

                </div>

                {/* STORE SETUP */}
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.8fr_1fr]">

                  {/* SETUP CARD */}
                  <div
                    className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs md:p-6"
                  >

                    {/* PROGRESS */}
                    <div className="mb-4 flex items-center justify-between gap-2">

                      <h2 className="text-base font-bold text-[#241b1d]">
                        Your store is 25% ready
                      </h2>

                      <span className="rounded-full bg-[#f5efed] px-2.5 py-1 text-xs font-semibold text-[#4A2530]">
                        1 of 4 done
                      </span>

                    </div>

                    {/* PROGRESS BAR */}
                    <div className="mb-5 h-2 overflow-hidden rounded-full bg-[#f5efed]">
                      <div className="h-full w-1/4 rounded-full bg-[#4A2530]" />
                    </div>

                    {/* STORE CHECKLIST */}
                    <div className="space-y-0">

                      {/* STORE CREATED */}
                      <div className="flex items-center gap-3 border-b border-zinc-100 py-3.5">

                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-emerald-600"
                        />

                        <span className="text-sm font-medium text-zinc-700">
                          Store created
                        </span>

                      </div>

                      {/* PHOTO AND BIO */}
                      <div className="border-b border-zinc-100 py-4">

                        <div className="flex items-start gap-3">

                          <Circle
                            size={18}
                            className="mt-0.5 shrink-0 text-[#4A2530]"
                          />

                          <div className="min-w-0 flex-1">

                            <div className="flex justify-between gap-2">

                              <span className="text-sm font-semibold text-[#241b1d]">
                                Photo and bio
                              </span>

                              <span className="text-xs font-medium text-zinc-400">
                                1 min
                              </span>

                            </div>

                            <p className="mt-2 text-sm text-zinc-600">
                              Buyers can't see who they're paying yet.
                            </p>

                          </div>

                        </div>

                        <div className="mt-3.5 flex justify-end">

                          <button
                            onClick={() => handleMenuClick("Profile")}
                            className="rounded-xl bg-[#4A2530] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#351923]"
                          >
                            Add photo and bio
                          </button>

                        </div>

                      </div>

                      {/* PAYOUTS */}
                      <button
                        onClick={() => handleMenuClick("Earnings")}
                        className="flex w-full items-center justify-between rounded-xl border-b border-zinc-100 px-2 py-4 transition hover:bg-[#faf9f8]"
                      >

                        <div className="flex items-center gap-3">

                          <Circle size={18} className="text-zinc-300" />

                          <span className="text-sm font-medium text-[#241b1d]">
                            Payouts
                          </span>

                        </div>

                        <div className="flex items-center gap-2.5 text-zinc-400">
                          <span className="text-xs">2 min</span>
                          <ArrowRight size={15} className="text-[#4A2530]" />
                        </div>

                      </button>

                      {/* FIRST PRODUCT */}
                      <button
                        onClick={() => handleMenuClick("My Products")}
                        className="flex w-full items-center justify-between rounded-xl px-2 py-4 transition hover:bg-[#faf9f8]"
                      >

                        <div className="flex items-center gap-3">

                          <Circle size={18} className="text-zinc-300" />

                          <span className="text-sm font-medium text-[#241b1d]">
                            First product
                          </span>

                        </div>

                        <div className="flex items-center gap-2.5 text-zinc-400">
                          <span className="text-xs">5 min</span>
                          <ArrowRight size={15} className="text-[#4A2530]" />
                        </div>

                      </button>

                    </div>

                  </div>

                  {/* RIGHT STORE PREVIEW */}
                  <div
                    className="flex flex-col rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs"
                  >

                    <div className="mb-3 flex items-center justify-between">

                      <span className="text-xs font-semibold uppercase tracking-wider text-[#8b626b]">
                        Your page
                      </span>

                      <button
                        onClick={() => handleMenuClick("My Store")}
                        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-[#f6f3f1] hover:text-[#4A2530]"
                      >
                        <Pencil size={15} />
                      </button>

                    </div>

                    <h2
                      onClick={() => navigator.clipboard.writeText(storeUrl)}
                      title="Click to copy store link"
                      className="mb-4 w-fit cursor-pointer text-lg font-bold text-[#241b1d] transition-colors hover:text-[#4A2530]"
                    >
                      {storeName}
                    </h2>

                    {/* STORE MOCKUP */}
                    <div
                      className="mx-auto w-full max-w-[240px] overflow-hidden rounded-xl border border-zinc-200 bg-[#faf9f8] text-zinc-900 shadow-sm"
                    >

                      {/* BANNER */}
                      <div className="relative h-[96px] overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
                          alt="Store banner"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* STORE PROFILE */}
                      <div className="bg-white px-3 pb-4">

                        <div className="relative z-10 -mt-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#f5efed] shadow-xs">
                          <UserRound size={20} className="text-[#4A2530]" />
                        </div>

                        <h3 className="mt-2 text-sm font-bold text-[#241b1d]">
                          {storeName}
                        </h3>

                        <div className="mt-2 border-b border-zinc-100" />

                        <div className="mt-3 text-[10px] font-medium text-zinc-400">
                          Products
                        </div>

                        <div className="mt-0.5 text-xs font-bold text-[#241b1d]">
                          0
                        </div>

                        {/* MESSAGE BUTTON */}
                        <button
                          className="mt-3 w-full rounded-lg bg-[#4A2530] py-1.5 text-[10px] font-semibold text-white"
                        >
                          Message
                        </button>

                        {/* EMPTY PRODUCT AREA */}
                        <div
                          className="mt-3.5 flex h-[120px] flex-col items-center justify-center rounded-lg border border-dashed border-[#e5d9d5] bg-[#faf9f8] px-2 text-center"
                        >
                          <Package
                            size={18}
                            className="mb-1.5 text-[#8b626b]"
                          />

                          <p className="text-[10px] text-zinc-500">
                            This store has no products yet.
                          </p>
                        </div>

                      </div>

                    </div>

                    {/* STORE LINK */}
                    <div className="mt-4">

                      <p className="text-xs font-medium text-zinc-400">
                        Your storefront link
                      </p>

                      <p
                        onClick={() => navigator.clipboard.writeText(storeUrl)}
                        title="Click to copy link"
                        className="mt-1 w-fit cursor-pointer text-sm font-semibold text-[#4A2530] transition-colors hover:underline"
                      >
                        {window.location.host}/{storeSlug}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        Share it to get your first sale.
                      </p>

                    </div>

                    {/* STORE ACTIONS */}
                    <div className="mt-4 flex gap-2.5">

                      <button
                        onClick={handleCopyStoreLink}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#e5d9d5] bg-white py-2 text-xs font-semibold text-[#241b1d] transition hover:border-[#c7aab0] hover:bg-[#f6f3f1]"
                      >
                        <Copy size={13} className="text-[#4A2530]" />
                        Copy link
                      </button>

                      <button
                        onClick={() =>
                          window.open(
                            `${window.location.origin}/digitalstore`,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        }
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#4A2530] py-2 text-xs font-semibold text-white transition hover:bg-[#351923]"
                      >
                        <Eye size={13} />
                        View
                      </button>

                    </div>

                  </div>

                </div>

                {/* PAYOUT & WALLET */}
                <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xs md:grid-cols-2">

                  {/* WITHDRAW */}
                  <div className="border-b border-zinc-100 p-5 md:border-b-0 md:border-r md:p-6">

                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Available to withdraw
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tabular-nums text-[#241b1d]">
                      ₹0.00
                    </h2>

                    <button
                      onClick={() => handleMenuClick("Earnings")}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A2530] transition hover:text-[#351923]"
                    >
                      Withdraw <ArrowRight size={13} />
                    </button>

                  </div>

                  {/* WALLET */}
                  <div className="p-5 md:p-6">

                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Wallet credits
                    </p>

                    <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold tabular-nums text-[#241b1d]">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f5efed] text-[#4A2530]">
                        <Coins size={16} />
                      </span>
                      0
                    </h2>

                    <p className="mt-3 text-xs text-zinc-500">
                      From achievements
                    </p>

                    <button
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A2530] transition hover:text-[#351923]"
                    >
                      Earn credits <ArrowRight size={13} />
                    </button>

                  </div>

                </div>

                {/* ANALYTICS */}
                <div className="mt-7">

                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-lg font-bold text-[#241b1d]">
                      Where you appeared
                    </h2>

                    <div className="flex items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1">

                      {["7D", "30D", "3M", "6M"].map((range) => (
                        <button
                          key={range}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition
                          ${
                            range === "30D"
                              ? "bg-[#4A2530] font-semibold text-white"
                              : "text-zinc-500 hover:bg-[#f6f3f1] hover:text-[#241b1d]"
                          }`}
                        >
                          {range}
                        </button>
                      ))}

                      <button
                        onClick={() => handleMenuClick("Analytics")}
                        className="inline-flex items-center gap-1 px-2.5 text-xs font-semibold text-[#4A2530] transition hover:text-[#351923]"
                      >
                        Analytics <ArrowRight size={12} />
                      </button>

                    </div>

                  </div>

                  {/* ANALYTICS CARDS */}
                  <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">

                    <AnalyticsCard
                      title="Visits"
                      value="0"
                      icon={ExternalLink}
                    />

                    <AnalyticsCard
                      title="Earnings"
                      value="₹0.00"
                      icon={Wallet}
                    />

                    <AnalyticsCard
                      title="Sales"
                      value="0"
                      icon={Package}
                    />

                    <AnalyticsCard
                      title="Sales per product view"
                      value="—"
                      icon={BarChart3}
                    />

                  </div>

                </div>

                {/* RECENT ACTIVITY */}
                <div
                  className="mt-6 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs sm:p-6"
                >

                  <h2 className="mb-4 text-base font-bold text-[#241b1d]">
                    Recent Activity
                  </h2>

                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#e5d9d5] bg-[#faf9f8] py-10 text-zinc-500">

                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
                      <ShoppingCart size={20} />
                    </div>

                    <p className="text-sm font-medium text-zinc-600">
                      No recent activity yet.
                    </p>

                  </div>

                </div>

              </div>

        ) : activeMenu === "My Products" ? (
  showAddProduct ? (
    <AddProduct
      isSeller={true}
      onBack={() => setShowAddProduct(false)}
    />
  ) : (
    <SellerProducts
      onDigitalProductClick={() => setShowAddProduct(true)}
    />
  )
) : activeMenu === "Orders" ? (

  <div className="mx-auto w-full max-w-[1100px]">

    {/* ORDERS HEADER */}
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
        Sales
      </p>
      <div className="mt-1 flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">Orders</h1>

        <span className="cursor-help text-zinc-400 transition hover:text-[#4A2530]">
          <Info size={16} />
        </span>
      </div>

      <p className="mt-1 text-sm text-zinc-500">
        Every order, customer and payment.
      </p>
    </div>

    {/* ORDERS CONTAINER */}
    <div className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs md:p-6">

      {/* TABS + SEARCH */}
      <div className="flex flex-col items-start justify-between gap-3 xl:flex-row xl:items-center">

        {/* ORDER FILTER TABS */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-[#faf9f8] p-1">

          {["All", "Completed", "Awaiting payment", "Abandoned", "Refunded"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveOrderTab(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition sm:text-sm
              ${
                activeOrderTab === tab
                  ? "bg-[#4A2530] font-semibold text-white shadow-2xs"
                  : "text-zinc-600 hover:bg-white hover:text-[#241b1d]"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>

        {/* SEARCH */}
        <div className="flex w-full items-center gap-2 rounded-xl border border-zinc-200 bg-[#faf9f8] px-3.5 py-2.5 transition focus-within:border-[#4A2530] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#4A2530]/10 xl:w-[290px]">

          <Search size={15} className="shrink-0 text-zinc-400" />

          <input
            type="text"
            placeholder="Search orders"
            value={orderSearch}
            onChange={(e) => setOrderSearch(e.target.value)}
            className="w-full bg-transparent text-sm text-[#241b1d] outline-none placeholder:text-zinc-400"
          />

        </div>

      </div>


      {ordersLoading ? (
        <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 text-zinc-500">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#e5d9d5] border-t-[#4A2530]" />
          <span className="text-sm font-medium">Loading orders...</span>
        </div>
      ) : ordersError ? (
        <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-red-600">{ordersError}</p>

          <button
            onClick={fetchSellerOrders}
            className="mt-4 rounded-xl border border-[#e5d9d5] bg-white px-4 py-2 text-sm font-semibold text-[#241b1d] transition hover:bg-[#f6f3f1]"
          >
            Retry
          </button>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="flex min-h-[250px] flex-col items-center justify-center px-4 text-center md:min-h-[300px]">

          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5efed] text-[#4A2530]">
            <ShoppingCart size={22} />
          </div>

          <h2 className="text-lg font-bold text-[#241b1d]">
            No orders yet
          </h2>

          <p className="mt-1.5 text-sm text-zinc-500">
            Share a product to make your first sale.
          </p>

          <button
            onClick={() => handleMenuClick("My Products")}
            className="mt-6 rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
          >
            View products
          </button>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#faf9f8] text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3.5 text-left">Order ID</th>
                <th className="px-4 py-3.5 text-left">Customer</th>
                <th className="px-4 py-3.5 text-left">Product</th>
                <th className="px-4 py-3.5 text-left">Date</th>
                <th className="px-4 py-3.5 text-left">Amount</th>
                <th className="px-4 py-3.5 text-left">Payment</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-100">
              {filteredOrders.map((order) => (
                <tr
                  key={order.orderId}
                  className="transition hover:bg-[#faf9f8]"
                >
                  {/* Order ID */}
                  <td className="px-4 py-4 font-mono text-xs font-semibold text-[#4A2530]">
                    #{order.orderId?.toString().slice(-8)}
                  </td>

                  {/* Customer */}
                  <td className="px-4 py-4">
                    <div className="text-sm font-semibold text-[#241b1d]">
                      {order.buyer?.name || "Customer"}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-500">
                      {order.buyer?.email || ""}
                    </div>
                  </td>

                  {/* Products */}
                  <td className="px-4 py-4 text-sm text-zinc-700">
                    <div>
                      {order.products?.map((product, index) => (
                        <div key={product.productId || index} className="mb-1 last:mb-0">
                          {product.productName} × {product.quantity}
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-4 py-4 text-sm text-zinc-500">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString("en-IN")
                      : "-"}
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-4 text-sm font-bold tabular-nums text-[#241b1d]">
                    ₹{order.sellerAmount || 0}
                  </td>

                  {/* Payment Status */}
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        order.paymentStatus === "paid"
                          ? "bg-emerald-50 text-emerald-700"
                          : order.paymentStatus === "refunded"
                          ? "bg-[#f5efed] text-[#4A2530]"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {order.paymentStatus || "pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Orders Pagination */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">

            <p className="text-sm text-zinc-500">
              Total Orders: <span className="font-semibold text-[#241b1d]">{ordersTotal}</span>
            </p>

            <div className="flex items-center gap-2">

              <button
                disabled={!ordersPagination?.hasPrevPage || ordersLoading}
                onClick={() => setOrdersPage((prev) => prev - 1)}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-[#f6f3f1] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="px-2 text-sm font-medium text-zinc-500">
                Page {ordersPagination?.currentPage || 1} of {ordersPagination?.totalPages || 1}
              </span>

              <button
                disabled={!ordersPagination?.hasNextPage || ordersLoading}
                onClick={() => setOrdersPage((prev) => prev + 1)}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-[#f6f3f1] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>
          </div>
        </div>
      )}


    </div>

  </div>

) : activeMenu === "Profile" ? (
  <MyAccount />
) : (

              /* OTHER SIDEBAR PAGES */
              <div className="mx-auto max-w-[1000px]">

                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
                    Seller Section
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#241b1d] md:text-3xl">
                    {activeMenu}
                  </h1>
                </div>

                <div
                  className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs md:p-8"
                >

                  <h2 className="text-xl font-bold text-[#241b1d]">
                    {activeMenu}
                  </h2>

                  <p className="mt-2 text-sm text-zinc-500">
                    This section will be connected with your existing
                    project functionality.
                  </p>

                </div>

              </div>

            )}

          </main>

          {/* SCROLLBAR HIDDEN CSS */}
          <style>{`
            .seller-main-scroll {
              scrollbar-width: none;
              -ms-overflow-style: none;
            }

            .seller-main-scroll::-webkit-scrollbar {
              display: none;
            }

            .seller-sidebar-scroll {
              scrollbar-width: none;
              -ms-overflow-style: none;
            }

            .seller-sidebar-scroll::-webkit-scrollbar {
              display: none;
            }
          `}</style>

        </div>

      </div>
{showCopyToast && (
  <div className="fixed bottom-5 right-5 z-[9999] flex items-center gap-3 rounded-xl border border-[#4A2530]/20 bg-[#241b1d] px-5 py-3.5 text-white shadow-2xl animate-in fade-in slide-in-from-bottom-2">

    <CheckCircle2 size={18} className="text-[#e5d9d5]" />

    <span className="text-sm font-medium">
      Store link copied
    </span>

  </div>
)}
    </div>
  
);
}

/* ANALYTICS CARD */
function AnalyticsCard({ title, value, icon: Icon }) {
  return (
    <div
      className="min-w-0 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs transition hover:border-[#c7aab0] sm:p-5"
    >

      <div className="flex items-center justify-between gap-2">

        <p className="truncate text-xs font-medium text-zinc-500">
          {title}
        </p>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5efed] text-[#4A2530]">
          <Icon size={15} />
        </span>

      </div>

      <h2 className="mt-3 text-xl font-bold tabular-nums text-[#241b1d]">
        {value}
      </h2>

    </div>
  );
}

function FeatureDropdown() {
  const [open, setOpen] = useState(false);

  // All in one is an independent option. Individual features are separate.
  const [selectedFeatures, setSelectedFeatures] = useState(["All in one"]);

  const features = ["AutoDMs", "Newsletter"];
  const allInOneSelected = selectedFeatures.includes("All in one");

  const toggleFeature = (feature) => {
    setSelectedFeatures((prev) => {
      if (prev.includes(feature)) {
        return prev.filter((item) => item !== feature);
      }

      // Selecting an individual feature removes All in one.
      return [...prev.filter((item) => item !== "All in one"), feature];
    });
  };


  const toggleAll = () => {
    setSelectedFeatures((prev) =>
      prev.includes("All in one") ? [] : ["All in one"]
    );
  };

  const dropdownLabel =
    selectedFeatures.length === 0
      ? "Select features"
      : selectedFeatures.join(" + ");

  return (
    <div className="relative w-full">
      {/* Dropdown Button */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-[#e5d9d5] bg-[#faf9f8] px-3 text-sm font-medium text-[#241b1d] transition hover:border-[#4A2530] hover:bg-white"
      >
        <span className="min-w-0 truncate text-left leading-none">
          {dropdownLabel}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-zinc-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>


      {/* Dropdown */}
      {open && (
        <div
          className="absolute left-0 right-0 top-full z-[100] mt-1.5 overflow-hidden rounded-xl border border-[#e5d9d5] bg-white shadow-xl"
        >
          {/* All in one */}
          <button
            type="button"
            onClick={toggleAll}
            className="flex min-h-10 w-full items-center gap-3 px-3 text-left text-sm text-[#241b1d] transition hover:bg-[#f6f3f1]"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                allInOneSelected
                  ? "border-[#4A2530] bg-[#4A2530] text-white"
                  : "border-zinc-300 bg-white"
              }`}
            >
              {allInOneSelected && <Check size={12} />}
            </span>

            <span className="leading-none">All in one</span>
          </button>


          <div className="mx-3 border-t border-zinc-100" />

          {/* Individual Features */}
          {features.map((feature) => {
            const checked = selectedFeatures.includes(feature);

            return (
              <button
                type="button"
                key={feature}
                onClick={() => toggleFeature(feature)}
                className="flex min-h-10 w-full items-center gap-3 px-3 text-left text-sm text-[#241b1d] transition hover:bg-[#f6f3f1]"
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    checked
                      ? "border-[#4A2530] bg-[#4A2530] text-white"
                      : "border-zinc-300 bg-white"
                  }`}
                >
                  {checked && <Check size={12} />}
                </span>

                <span className="leading-none">{feature}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
