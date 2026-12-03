import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import CreateStore from "./CreateStore";
import { useNavigate } from "react-router-dom";
import SellerProducts from "./SellerProducts";
import AddProduct from "../admin/AddProduct";
import { getMyStore } from "../../services/storeService";
import StoreSettings from "./StoreSettings";

const menuItems = [
  { name: "Home", icon: LayoutDashboard },
  { name: "My Products", icon: Package },
  { name: "Orders", icon: ShoppingCart },
  { name: "My Downloads", icon: Download },
  { name: "Profile", icon: User },
  { name: "Analytics", icon: BarChart3 },
  { name: "Earnings", icon: Wallet },
  { name: "Coupons", icon: Ticket },
];

export default function SellerDashboard() {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showCreateStore, setShowCreateStore] = useState(false);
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

  const [sellerStore, setSellerStore] = useState(null);
  const [sellerProducts, setSellerProducts] = useState([]);

  const [storeLoading, setStoreLoading] = useState(true);
  const [storeError, setStoreError] = useState("");

  const [showCopyToast, setShowCopyToast] = useState(false);

  const storeName = sellerStore?.storeName || "My Store";
  const storeSlug = sellerStore?.slug || "";

  const storeUrl = storeSlug
    ? `${window.location.origin}/store/${storeSlug}`
    : "";

  const filteredOrders = orders.filter((order) => {
    // 1. Tab filter
    const matchesTab =
      activeOrderTab === "All" ||
      (activeOrderTab === "Completed" && order.paymentStatus === "paid") ||
      (activeOrderTab === "Awaiting payment" &&
        order.paymentStatus === "pending") ||
      (activeOrderTab === "Abandoned" && order.orderStatus === "abandoned") ||
      (activeOrderTab === "Refunded" && order.paymentStatus === "refunded");

    // 2. Search filter
    const search = orderSearch.toLowerCase().trim();

    const matchesSearch =
      !search ||
      String(order._id || "")
        .toLowerCase()
        .includes(search) ||
      String(order.customerName || "")
        .toLowerCase()
        .includes(search) ||
      String(order.productName || "")
        .toLowerCase()
        .includes(search);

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

      setOrdersError(error.response?.data?.message || "Failed to load orders.");
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    // Orders are available only after the seller's store is approved.
    if (sellerStore?.status !== "active") return;
    fetchSellerOrders();
  }, [sellerStore?.status, ordersPage, activeOrderTab, orderSearch]);

  const handleCopyStoreLink = async () => {
    if (!storeUrl) return;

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

  const fetchMyStore = async () => {
    try {
      setStoreLoading(true);
      setStoreError("");

      const response = await getMyStore();

      setSellerStore(response.store);
      setSellerProducts(response.products || []);
    } catch (error) {
      // A 404 simply means this customer has not created a store yet.
      if (error.response?.status === 404) {
        setSellerStore(null);
        setSellerProducts([]);
        setStoreError("");
      } else {
        console.error("Fetch seller store error:", error);
        setStoreError(error.response?.data?.message || "Unable to load store");
      }
    } finally {
      setStoreLoading(false);
    }
  };

  useEffect(() => {
    fetchMyStore();
  }, []);

  // ================= VIEW STORE =================
  const handleViewStore = () => {
    if (!storeUrl) return;

    window.open(storeUrl, "_blank", "noopener,noreferrer");
  };

  const handleMenuClick = (name) => {
    setActiveMenu(name);
    setShowAddProduct(false);
    setSidebarOpen(false);
  };

  // Initial store lookup: do not show seller tools until the lookup finishes.
  if (storeLoading) {
    return (
      <div className="min-h-screen bg-[#202020] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#444] border-t-[#d05a91]" />
          <p className="text-sm text-gray-300">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // No store yet: let a customer create one from the dashboard.
  if (!sellerStore) {
    if (showCreateStore) {
      return (
        <div className="min-h-screen bg-[#202020] text-white px-4 py-8 md:px-8">
          <div className="mx-auto max-w-3xl">
            <CreateStore
              onBack={() => setShowCreateStore(false)}
              onStoreCreated={fetchMyStore}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#202020] text-white flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl rounded-2xl border border-[#383838] bg-[#151515] p-7 md:p-10 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#33252d] text-[#e88ab3]">
            <Store size={32} />
          </div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d88aae]">
            Seller dashboard
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold">
            Start selling with your own store
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
            Create your store to publish digital products, manage orders and
            build your online business.
          </p>

          {storeError && (
            <p className="mt-4 text-sm text-red-400">{storeError}</p>
          )}

          <button
            type="button"
            onClick={() => setShowCreateStore(true)}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#b04d7b] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#c45a89]"
          >
            <Plus size={17} />
            Create Your Store
          </button>
        </div>
      </div>
    );
  }

  // Store exists but is waiting for admin approval (or has been rejected).
  if (sellerStore.status !== "active") {
    const isRejected = sellerStore.status === "rejected";

    return (
      <div className="min-h-screen bg-[#202020] text-white flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl rounded-2xl border border-[#383838] bg-[#151515] p-7 md:p-10 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#33252d] text-[#e88ab3]">
            <Store size={32} />
          </div>
          <h1 className="text-2xl font-semibold">
            {isRejected
              ? "Store approval was not granted"
              : "Your store is under review"}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
            {isRejected
              ? "Your store was not approved. Please contact the administrator for more information."
              : "Your store has been created successfully. Our admin team will review it. Seller tools will become available once it is approved."}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#5a4930] bg-[#302719] px-4 py-2 text-sm text-amber-300">
            <Circle size={9} />
            {isRejected ? "Rejected" : "Pending approval"}
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Store: {sellerStore.storeName}
          </p>
          <button
            type="button"
            onClick={fetchMyStore}
            className="mt-7 rounded-lg border border-[#444] px-5 py-2.5 text-sm text-gray-200 transition hover:bg-[#252525]"
          >
            Refresh status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#202020] text-white flex overflow-hidden">
      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50
        w-[240px] bg-[#111111] border-r border-[#303030]
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* SIDEBAR HEADER */}
        <div
          className="h-[60px] flex items-center justify-between
        px-5 border-b border-[#303030] shrink-0"
        >
          <h1 className="text-2xl font-bold tracking-tight">
            Digital<span className="text-[#d05a91]">Store</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* SIDEBAR SCROLL */}
        <div className="seller-sidebar-scroll flex-1 overflow-y-auto px-3 py-3">
          <div className="px-3 py-3">
            <FeatureDropdown />
          </div>

          {/* SIDEBAR MENU */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => handleMenuClick(item.name)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5
                  rounded-lg text-sm transition-colors
                  ${
                    activeMenu === item.name
                      ? "bg-[#33252d] text-[#e88ab3]"
                      : "text-gray-300 hover:bg-[#242424] hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* SIDEBAR BOTTOM */}
        <div className="shrink-0 border-t border-[#303030] p-3 space-y-2">
          <button
            onClick={() => handleMenuClick("Settings")}
            className="w-full flex items-center gap-3 px-3 py-2
            text-gray-400 hover:text-white text-sm"
          >
            <Settings size={18} />
            Settings
          </button>

          <div
            className="flex items-center justify-between
          border-t border-[#303030] pt-3 px-2 text-sm"
          >
            <span className="text-gray-400 flex items-center gap-2">
              <Circle size={15} />
              Free plan
            </span>

            <button className="text-[#d05a91] hover:text-pink-400">
              Upgrade
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* MAIN AREA */}
      <div className="flex-1 min-w-0 flex flex-col h-screen">
        {/* TOPBAR */}
        <header
          className="h-[60px] shrink-0 bg-[#111111]
          border-b border-[#303030] px-4 md:px-6
          flex items-center justify-between gap-3"
        >
          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-[#252525] rounded-lg"
            >
              <Menu size={20} />
            </button>

            {/* SEARCH */}
            <div
              className="hidden sm:flex items-center gap-2
              bg-[#181818] border border-[#383838] rounded-xl
              px-3 py-2 w-[240px] md:w-[320px]"
            >
              <Search size={16} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search"
                className="bg-transparent outline-none text-sm
                text-white placeholder:text-gray-500 w-full"
              />

              <span className="text-xs text-gray-500 whitespace-nowrap">
                Ctrl K
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleViewStore}
              className="hidden sm:flex items-center gap-2
              border border-[#444444] rounded-lg px-3 py-2
              text-sm hover:bg-[#252525]"
            >
              <Store size={15} />
              View Store
              <ExternalLink size={13} />
            </button>

            <button className="p-2 text-gray-400 hover:text-white">
              <Bell size={18} />
            </button>

            <button
              className="flex items-center gap-2 text-sm
              hover:bg-[#252525] rounded-lg p-1.5"
            >
              <div
                className="w-8 h-8 rounded-full bg-gray-600
              flex items-center justify-center text-white font-medium"
              >
                S
              </div>

              <span className="hidden sm:block">Sandhya Chouhan</span>
            </button>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {/* CENTER SCROLL AREA */}
          <main
            className="seller-main-scroll flex-1 min-w-0 overflow-y-auto
            px-4 py-5 md:px-8 md:py-7"
          >
            {showCreateStore ? (
              <CreateStore
                onBack={() => setShowCreateStore(false)}
                onStoreCreated={fetchMyStore}
              />
            ) : activeMenu === "Home" ? (
              <div className="max-w-[1000px] mx-auto">
                {/* GREETING */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-semibold">
                      Good afternoon, Sandhya
                    </h1>
                  </div>

                  <button
                    onClick={() => handleMenuClick("My Products")}
                    className="flex items-center gap-2 bg-[#b04d7b]
                    hover:bg-[#c45a89] text-white rounded-lg
                    px-4 py-2 text-sm whitespace-nowrap"
                  >
                    <Plus size={16} />
                    New Product
                  </button>
                </div>

                {/* STORE SETUP */}
                <div className="grid grid-cols-1 xl:grid-cols-[1.8fr_1fr] gap-5">
                  {/* SETUP CARD */}
                  <div
                    className="bg-[#151515] border border-[#383838]
                    rounded-2xl p-5 md:p-6"
                  >
                    {/* PROGRESS */}
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <h2 className="font-semibold">Your store is 25% ready</h2>

                      <span className="text-sm text-gray-400">1 of 4 done</span>
                    </div>

                    {/* PROGRESS BAR */}
                    <div className="h-1.5 rounded-full bg-[#333333] mb-5 overflow-hidden">
                      <div className="h-full w-1/4 bg-[#b04d7b] rounded-full" />
                    </div>

                    {/* STORE CHECKLIST */}
                    <div className="space-y-0">
                      {/* STORE CREATED */}
                      <div className="flex items-center gap-3 py-3 border-b border-[#333333]">
                        <CheckCircle2
                          size={18}
                          className="text-green-400 shrink-0"
                        />

                        <span className="text-sm text-gray-300">
                          Store created
                        </span>
                      </div>

                      {/* PHOTO AND BIO */}
                      <div className="py-4 border-b border-[#333333]">
                        <div className="flex items-start gap-3">
                          <Circle
                            size={18}
                            className="text-[#d05a91] shrink-0 mt-0.5"
                          />

                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between gap-2">
                              <span className="font-medium text-sm">
                                Photo and bio
                              </span>

                              <span className="text-xs text-gray-500">
                                1 min
                              </span>
                            </div>

                            <p className="text-sm font-medium mt-3">
                              Buyers can't see who they're paying yet.
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-end mt-3">
                          <button
                            onClick={() => handleMenuClick("Profile")}
                            className="bg-[#b04d7b] hover:bg-[#c45a89]
                            rounded-lg px-4 py-2 text-sm"
                          >
                            Add photo and bio
                          </button>
                        </div>
                      </div>

                      {/* PAYOUTS */}
                      <button
                        onClick={() => handleMenuClick("Earnings")}
                        className="w-full flex items-center justify-between
                        py-4 border-b border-[#333333] hover:bg-[#1e1e1e]
                        px-1 transition"
                      >
                        <div className="flex items-center gap-3">
                          <Circle size={18} className="text-gray-500" />

                          <span className="text-sm font-medium">Payouts</span>
                        </div>

                        <div className="flex items-center gap-3 text-gray-400">
                          <span className="text-xs">2 min</span>
                          <ArrowRight size={15} />
                        </div>
                      </button>

                      {/* FIRST PRODUCT */}
                      <button
                        onClick={() => handleMenuClick("My Products")}
                        className="w-full flex items-center justify-between
                        py-4 hover:bg-[#1e1e1e] px-1 transition"
                      >
                        <div className="flex items-center gap-3">
                          <Circle size={18} className="text-gray-500" />

                          <span className="text-sm font-medium">
                            First product
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-gray-400">
                          <span className="text-xs">5 min</span>
                          <ArrowRight size={15} />
                        </div>
                      </button>
                    </div>
                  </div>
                  {!storeLoading && !sellerStore ? (
                    <div
                      className="bg-[#151515] border border-[#383838]
    rounded-2xl p-6 flex flex-col items-center justify-center
    text-center min-h-[350px]"
                    >
                      <Store size={42} className="text-[#d05a91] mb-4" />

                      <h2 className="text-lg font-semibold">
                        Create Your Store
                      </h2>

                      <p className="text-sm text-gray-400 mt-2">
                        Set up your online store and start selling digital
                        products.
                      </p>

                      <button
                        onClick={() => setShowCreateStore(true)}
                        className="mt-5 bg-[#b04d7b] hover:bg-[#c45a89]
      text-white rounded-lg px-5 py-2.5 text-sm"
                      >
                        <Plus size={16} className="inline mr-2" />
                        Create Store
                      </button>
                    </div>
                  ) : (
                    <div
                      className="bg-[#151515] border border-[#383838]
                    rounded-2xl p-4 flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-400">Your page</span>

                        <button
                          onClick={() => handleMenuClick("My Store")}
                          className="text-gray-400 hover:text-white"
                        >
                          <Pencil size={15} />
                        </button>
                      </div>

                      <h2
                        onClick={handleCopyStoreLink}
                        title="Click to copy store link"
                        className="text-lg font-medium mb-4 cursor-pointer
  transition-colors hover:text-[#d05a91] w-fit"
                      >
                        {storeLoading ? "Loading store..." : storeName}
                      </h2>

                      {/* STORE MOCKUP */}
                      <div
                        className="mx-auto w-full max-w-[240px]
                      bg-white rounded-xl overflow-hidden text-gray-900
                      shadow-xl"
                      >
                        {/* BANNER */}
                        <div className="h-[100px] overflow-hidden relative">
                          <img
                            src={
                              sellerStore?.banner?.url ||
                              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
                            }
                            alt="Store banner"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* STORE PROFILE */}
                        <div className="px-3 pb-4">
                          <div
                            className="w-11 h-11 rounded-full
  bg-gray-200 border-2 border-white -mt-5
  flex items-center justify-center overflow-hidden"
                          >
                            {sellerStore?.logo?.url ? (
                              <img
                                src={sellerStore.logo.url}
                                alt="Store logo"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <UserRound size={22} className="text-gray-500" />
                            )}
                          </div>

                          <h3 className="font-semibold text-sm mt-2">
                            {storeName}
                          </h3>

                          <div className="border-b border-gray-200 mt-2" />

                          <div className="mt-3 text-[8px] text-gray-500">
                            Products
                          </div>

                          <div className="text-xs font-medium mt-1">
                            {storeLoading ? "..." : sellerProducts.length}
                          </div>

                          {/* MESSAGE BUTTON */}
                          <button
                            className="w-full mt-3 bg-[#743b51]
                          text-white rounded-md py-1.5 text-[9px]"
                          >
                            Message
                          </button>

                          {/* DYNAMIC PRODUCT PREVIEW */}
                          <div className="mt-4 space-y-2">
                            {storeLoading ? (
                              <div
                                className="h-[100px] flex items-center justify-center
                              border border-dashed border-gray-300 rounded-lg"
                              >
                                <p className="text-[9px] text-gray-400">
                                  Loading products...
                                </p>
                              </div>
                            ) : sellerProducts.length === 0 ? (
                              <div
                                className="border border-dashed border-gray-300
                              rounded-lg h-[100px] flex flex-col items-center
                              justify-center text-center px-2"
                              >
                                <Package
                                  size={20}
                                  className="text-gray-300 mb-2"
                                />
                                <p className="text-[8px] text-gray-400">
                                  This store has no products yet.
                                </p>
                              </div>
                            ) : (
                              sellerProducts.slice(0, 2).map((product) => (
                                <div
                                  key={product._id}
                                  className="flex items-center gap-2 border
                                  border-gray-200 rounded-lg p-2"
                                >
                                  <div
                                    className="w-10 h-10 shrink-0 rounded
                                  bg-gray-100 overflow-hidden flex items-center
                                  justify-center"
                                  >
                                    {product.images?.[0]?.url ? (
                                      <img
                                        src={product.images[0].url}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <Package
                                        size={15}
                                        className="text-gray-400"
                                      />
                                    )}
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <p
                                      className="text-[9px] font-medium
                                    text-gray-800 truncate"
                                    >
                                      {product.name}
                                    </p>
                                    <p className="text-[9px] text-gray-500 mt-0.5">
                                      ₹{product.price}
                                    </p>
                                  </div>
                                </div>
                              ))
                            )}

                            {sellerProducts.length > 2 && (
                              <p className="text-[8px] text-center text-gray-500">
                                +{sellerProducts.length - 2} more products
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* STORE LINK */}
                      <div className="mt-4">
                        <p className="text-sm text-gray-400">Your page</p>

                        <p
                          onClick={() =>
                            navigator.clipboard.writeText(storeUrl)
                          }
                          title="Click to copy link"
                          className="text-[#d08cae] text-sm mt-1 cursor-pointer
  transition-colors hover:text-[#d05a91] w-fit"
                        >
                          {storeLoading
                            ? "Loading..."
                            : storeSlug
                              ? `${window.location.host}/store/${storeSlug}`
                              : "Store not created"}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          Share it to get your first sale.
                        </p>
                      </div>

                      {/* STORE ACTIONS */}
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={handleCopyStoreLink}
                          className="flex-1 flex items-center justify-center
  gap-2 border border-[#444444] hover:bg-[#252525]
  rounded-lg py-2 text-xs"
                        >
                          <Copy size={13} />
                          Copy link
                        </button>

                        <button
                          onClick={handleViewStore}
                          disabled={storeLoading || !storeSlug}
                          className="flex-1 flex items-center justify-center gap-2
  border border-[#444444] hover:bg-[#252525]
  rounded-lg py-2 text-xs disabled:opacity-50"
                        >
                          <Eye size={13} />
                          View
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* PAYOUT & WALLET */}
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-0
                bg-[#151515] border border-[#383838] rounded-2xl
                mt-5 overflow-hidden"
                >
                  {/* WITHDRAW */}
                  <div
                    className="p-5 md:p-6 border-b md:border-b-0
                  md:border-r border-[#383838]"
                  >
                    <p className="text-sm text-gray-400">
                      Available to withdraw
                    </p>

                    <h2 className="text-2xl font-semibold mt-2">₹0.00</h2>

                    <button
                      onClick={() => handleMenuClick("Earnings")}
                      className="text-xs text-gray-400 hover:text-white mt-4"
                    >
                      Withdraw <ArrowRight size={12} className="inline ml-1" />
                    </button>
                  </div>

                  {/* WALLET */}
                  <div className="p-5 md:p-6">
                    <p className="text-sm text-gray-400">Wallet credits</p>

                    <h2 className="text-2xl font-semibold mt-2">🪙 0</h2>

                    <p className="text-xs text-gray-500 mt-3">
                      From achievements
                    </p>

                    <button className="text-xs text-gray-400 hover:text-white mt-2">
                      Earn credits{" "}
                      <ArrowRight size={12} className="inline ml-1" />
                    </button>
                  </div>
                </div>

                {/* ANALYTICS */}
                <div className="mt-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                    <h2 className="font-semibold">Where you appeared</h2>

                    <div
                      className="flex items-center gap-1
                    bg-[#151515] border border-[#383838]
                    rounded-lg p-1"
                    >
                      {["7D", "30D", "3M", "6M"].map((range) => (
                        <button
                          key={range}
                          className={`px-3 py-1.5 text-xs rounded-md
                          ${
                            range === "30D"
                              ? "bg-[#333333] text-white"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {range}
                        </button>
                      ))}

                      <button
                        onClick={() => handleMenuClick("Analytics")}
                        className="px-2 text-xs text-gray-400 hover:text-white"
                      >
                        Analytics{" "}
                        <ArrowRight size={12} className="inline ml-1" />
                      </button>
                    </div>
                  </div>

                  {/* ANALYTICS CARDS */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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

                    <AnalyticsCard title="Sales" value="0" icon={Package} />

                    <AnalyticsCard
                      title="Sales per product view"
                      value="—"
                      icon={BarChart3}
                    />
                  </div>
                </div>

                {/* RECENT ACTIVITY */}
                <div
                  className="mt-6 bg-[#151515] border border-[#383838]
                  rounded-2xl p-5"
                >
                  <h2 className="font-semibold mb-4">Recent Activity</h2>

                  <div
                    className="flex flex-col items-center
                  justify-center py-8 text-gray-500"
                  >
                    <ShoppingCart size={30} className="mb-3" />

                    <p className="text-sm">No recent activity yet.</p>
                  </div>
                </div>
              </div>
            ) : activeMenu === "My Products" ? (
              showAddProduct ? (
                <AddProduct
                  isSeller={true}
                  onBack={() => setShowAddProduct(false)}
                  onProductCreated={fetchMyStore}
                />
              ) : (
                <SellerProducts
                  onDigitalProductClick={() => setShowAddProduct(true)}
                />
              )
            ) : activeMenu === "Orders" ? (
              <div className="w-full max-w-[1100px] mx-auto">
                {/* ORDERS HEADER */}
                <div className="mb-6">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-semibold">Orders</h1>

                    <span className="text-gray-500 text-sm cursor-help">ⓘ</span>
                  </div>

                  <p className="text-gray-400 text-sm mt-1">
                    Every order, customer and payment.
                  </p>
                </div>

                {/* ORDERS CONTAINER */}
                <div className="bg-[#111111] border border-[#303030] rounded-2xl p-3 md:p-4">
                  {/* TABS + SEARCH */}
                  <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-3">
                    {/* ORDER FILTER TABS */}
                    <div className="flex items-center flex-wrap border border-[#383838] rounded-lg overflow-hidden">
                      {[
                        "All",
                        "Completed",
                        "Awaiting payment",
                        "Abandoned",
                        "Refunded",
                      ].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveOrderTab(tab)}
                          className={`px-4 py-2.5 text-sm border-r last:border-r-0 border-[#383838] transition
    ${
      activeOrderTab === tab
        ? "bg-[#33252d] text-[#e88ab3] font-medium"
        : "text-gray-400 hover:bg-[#222222] hover:text-white"
    }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    {/* SEARCH */}
                    <div
                      className="flex items-center gap-2 border border-[#383838]
          rounded-lg px-3 py-2 w-full xl:w-[290px]"
                    >
                      <Search size={15} className="text-gray-500 shrink-0" />

                      <input
                        type="text"
                        placeholder="Search orders"
                        value={orderSearch}
                        onChange={(e) => setOrderSearch(e.target.value)}
                        className="bg-transparent outline-none text-sm text-white
  placeholder:text-gray-500 w-full"
                      />
                    </div>
                  </div>

                  {ordersLoading ? (
                    <div className="min-h-[250px] flex items-center justify-center text-gray-400">
                      Loading orders...
                    </div>
                  ) : ordersError ? (
                    <div className="min-h-[250px] flex flex-col items-center justify-center text-center">
                      <p className="text-red-400">{ordersError}</p>

                      <button
                        onClick={fetchSellerOrders}
                        className="mt-4 border border-[#383838] hover:bg-[#242424] rounded-lg px-4 py-2 text-sm"
                      >
                        Retry
                      </button>
                    </div>
                  ) : filteredOrders.length === 0 ? (
                    <div
                      className="min-h-[250px] md:min-h-[300px]
    flex flex-col items-center justify-center text-center px-4"
                    >
                      <h2 className="text-lg font-semibold text-white">
                        No orders yet
                      </h2>

                      <p className="text-gray-400 text-sm mt-2">
                        Share a product to make your first sale.
                      </p>

                      <button
                        onClick={() => handleMenuClick("My Products")}
                        className="mt-7 border border-[#383838] hover:bg-[#242424]
      text-white rounded-lg px-4 py-2 text-sm transition"
                      >
                        View products
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto mt-4">
                      <table className="w-full min-w-[800px] border-collapse">
                        <thead>
                          <tr className="border-b border-[#2a2a2a] text-gray-400 text-sm">
                            <th className="text-left py-4 px-4">Order ID</th>
                            <th className="text-left py-4 px-4">Customer</th>
                            <th className="text-left py-4 px-4">Product</th>
                            <th className="text-left py-4 px-4">Date</th>
                            <th className="text-left py-4 px-4">Amount</th>
                            <th className="text-left py-4 px-4">Payment</th>
                          </tr>
                        </thead>

                        <tbody>
                          {filteredOrders.map((order) => (
                            <tr
                              key={order.orderId}
                              className="border-b border-[#2a2a2a] hover:bg-[#171717] transition"
                            >
                              {/* Order ID */}
                              <td className="py-4 px-4 text-sm text-gray-300">
                                #{order.orderId?.toString().slice(-8)}
                              </td>

                              {/* Customer */}
                              <td className="py-4 px-4">
                                <div className="text-sm text-white">
                                  {order.buyer?.name || "Customer"}
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                  {order.buyer?.email || ""}
                                </div>
                              </td>

                              {/* Products */}
                              <td className="py-4 px-4 text-sm text-gray-300">
                                <div>
                                  {order.products?.map((product, index) => (
                                    <div
                                      key={product.productId || index}
                                      className="mb-1"
                                    >
                                      {product.productName} × {product.quantity}
                                    </div>
                                  ))}
                                </div>
                              </td>

                              {/* Date */}
                              <td className="py-4 px-4 text-sm text-gray-400">
                                {order.createdAt
                                  ? new Date(
                                      order.createdAt,
                                    ).toLocaleDateString("en-IN")
                                  : "-"}
                              </td>

                              {/* Amount */}
                              <td className="py-4 px-4 text-sm text-white font-medium">
                                ₹{order.sellerAmount || 0}
                              </td>

                              {/* Payment Status */}
                              <td className="py-4 px-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    order.paymentStatus === "paid"
                                      ? "bg-green-500/10 text-green-400"
                                      : order.paymentStatus === "refunded"
                                        ? "bg-purple-500/10 text-purple-400"
                                        : "bg-yellow-500/10 text-yellow-400"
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
                      <div className="flex items-center justify-between mt-6 border-t border-[#2a2a2a] pt-4">
                        <p className="text-sm text-gray-400">
                          Total Orders:{" "}
                          <span className="text-white font-medium">
                            {ordersTotal}
                          </span>
                        </p>

                        <div className="flex items-center gap-2">
                          <button
                            disabled={
                              !ordersPagination?.hasPrevPage || ordersLoading
                            }
                            onClick={() => setOrdersPage((prev) => prev - 1)}
                            className="px-4 py-2 text-sm rounded-lg border border-[#333] text-gray-300 hover:bg-[#222] disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            Previous
                          </button>

                          <span className="text-sm text-gray-400 px-2">
                            Page {ordersPagination?.currentPage || 1} of{" "}
                            {ordersPagination?.totalPages || 1}
                          </span>

                          <button
                            disabled={
                              !ordersPagination?.hasNextPage || ordersLoading
                            }
                            onClick={() => setOrdersPage((prev) => prev + 1)}
                            className="px-4 py-2 text-sm rounded-lg border border-[#333] text-gray-300 hover:bg-[#222] disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : activeMenu === "My Store" ? (
              <StoreSettings onStoreUpdated={fetchMyStore} />
            ) : (
              /* OTHER SIDEBAR PAGES */
              <div className="max-w-[1000px] mx-auto">
                <div className="mb-6">
                  <h1 className="text-2xl md:text-3xl font-semibold">
                    {activeMenu}
                  </h1>
                </div>

                <div
                  className="bg-[#151515] border border-[#383838]
                  rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-xl font-semibold">{activeMenu}</h2>

                  <p className="text-gray-400 text-sm mt-2">
                    This section will be connected with your existing project
                    functionality.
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
        <div
          className="fixed bottom-5 right-5 z-[9999] 
    flex items-center gap-3 bg-[#111111] 
    border border-[#383838] text-white 
    px-5 py-4 rounded-xl shadow-2xl
    animate-in fade-in slide-in-from-bottom-2"
        >
          <CheckCircle2 size={20} className="text-white" />

          <span className="text-sm font-medium">Store link copied</span>
        </div>
      )}
    </div>
  );
}

/* ANALYTICS CARD */
function AnalyticsCard({ title, value, icon: Icon }) {
  return (
    <div
      className="bg-[#151515] border border-[#383838]
      rounded-xl p-4 min-w-0"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-gray-400 truncate">{title}</p>

        <Icon size={15} className="text-gray-500 shrink-0" />
      </div>

      <h2 className="text-xl font-semibold mt-3">{value}</h2>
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
      prev.includes("All in one") ? [] : ["All in one"],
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
        className="h-10 w-full flex items-center justify-between gap-2
        bg-[#111111] border border-[#353535] hover:border-pink-500
        rounded-xl px-3 text-sm text-white transition"
      >
        <span className="min-w-0 truncate text-left leading-none">
          {dropdownLabel}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-gray-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute left-0 right-0 top-full mt-1 z-[100]
          bg-[#111111] border border-[#383838] rounded-xl
          shadow-2xl overflow-hidden"
        >
          {/* All in one */}
          <button
            type="button"
            onClick={toggleAll}
            className="w-full min-h-10 flex items-center gap-3 px-3
            hover:bg-[#242424] text-left text-sm text-white transition"
          >
            <span
              className={`w-4 h-4 shrink-0 rounded border flex items-center
              justify-center ${
                allInOneSelected
                  ? "bg-pink-500 border-pink-500"
                  : "border-gray-500"
              }`}
            >
              {allInOneSelected && <Check size={12} />}
            </span>

            <span className="leading-none">All in one</span>
          </button>

          <div className="border-t border-[#333333] mx-3" />

          {/* Individual Features */}
          {features.map((feature) => {
            const checked = selectedFeatures.includes(feature);

            return (
              <button
                type="button"
                key={feature}
                onClick={() => toggleFeature(feature)}
                className="w-full min-h-10 flex items-center gap-3 px-3
                hover:bg-[#242424] text-left text-sm text-white transition"
              >
                <span
                  className={`w-4 h-4 shrink-0 rounded border flex items-center
                  justify-center ${
                    checked ? "bg-pink-500 border-pink-500" : "border-gray-500"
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
