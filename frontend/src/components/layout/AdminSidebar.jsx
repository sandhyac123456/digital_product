

import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  PlusCircle,
  Tags,
  ShoppingBag,
  Settings,
  User,
  LogOut,
} from "lucide-react";
import { toast } from "react-toastify";
import useAuthStore from "../../stores/authStore";
import { getStoreSettings } from "../../services/storeSettingsService";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: Package,
  },
  {
    name: "Product Library",
    path: "/admin/product-library",
    icon: FolderKanban,
  },
  {
    name: "Add Product",
    path: "/admin/products/add",
    icon: PlusCircle,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: Tags,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
];

function AdminSidebar({ onNavigate }) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const [storeSettings, setStoreSettings] = useState({
    storeName: "DigitalStore",
    storeLogo: "",
  });

  // FETCH STORE SETTINGS
  useEffect(() => {
    const fetchStoreSettings = async () => {
      try {
        const response = await getStoreSettings();

        if (response.success && response.settings) {
          setStoreSettings({
            storeName:
              response.settings.storeName || "DigitalStore",
            storeLogo:
              response.settings.storeLogo || "",
          });
        }
      } catch (error) {
        console.error("Failed to fetch store settings:", error);
      }
    };

    // Initial fetch
    fetchStoreSettings();

    // Listen for store settings updates
    window.addEventListener(
      "store-settings-updated",
      fetchStoreSettings
    );

    // Cleanup
    return () => {
      window.removeEventListener(
        "store-settings-updated",
        fetchStoreSettings
      );
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-all duration-150 ${
      isActive
        ? "bg-indigo-600 text-white shadow-xs"
        : "text-zinc-400 hover:bg-zinc-900/90 hover:text-zinc-100"
    }`;

  return (
    <aside className="flex h-full w-64 flex-col border-r border-zinc-800/90 bg-zinc-950 text-white select-none">
      {/* Dynamic Store Branding */}
      <div className="border-b border-zinc-800/80 px-4 py-4">
        <div className="flex items-center gap-3">
          {storeSettings.storeLogo ? (
            <img
              src={storeSettings.storeLogo}
              alt={storeSettings.storeName}
              className="h-9 w-9 shrink-0 rounded-lg border border-zinc-800 bg-zinc-900 object-contain p-1"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              {storeSettings.storeName?.charAt(0)?.toUpperCase() || "D"}
            </div>
          )}

          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-white">
              {storeSettings.storeName}
            </h1>
            <p className="text-[11px] font-medium text-zinc-400">
              Admin Workspace
            </p>
          </div>
        </div>
      </div>

      {/* Navigation (no-scrollbar keeps scroll clean on short screens) */}
      <nav className="no-scrollbar flex-1 space-y-0.5 overflow-y-auto px-3 py-3.5">
        <p className="mb-1.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
          Catalog &amp; Sales
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin/products"}
              onClick={onNavigate}
              className={linkClass}
            >
              <Icon size={16} className="shrink-0" />
              <span className="truncate">{item.name}</span>
            </NavLink>
          );
        })}

        {/* Divider */}
        <div className="my-3 border-t border-zinc-800/80" />

        <p className="mb-1.5 px-3 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
          System
        </p>

        {/* Settings */}
        <NavLink
          to="/admin/settings"
          onClick={onNavigate}
          className={linkClass}
        >
          <Settings size={16} className="shrink-0" />
          <span className="truncate">Settings</span>
        </NavLink>

        {/* Admin Profile */}
        <NavLink
          to="/admin/profile"
          onClick={onNavigate}
          className={linkClass}
        >
          <User size={16} className="shrink-0" />
          <span className="truncate">Admin Profile</span>
        </NavLink>
      </nav>

      {/* Admin Account & Logout */}
      <div className="border-t border-zinc-800/80 p-3">
        <NavLink
          to="/admin/profile"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/70 px-3 py-2.5 transition hover:border-zinc-700 hover:bg-zinc-900"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-zinc-800 text-xs font-bold text-zinc-200">
            {(user?.name || "A").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {user?.name || "Admin Account"}
            </p>
            <p className="truncate text-[11px] text-zinc-400">
              {user?.email || "Store administrator"}
            </p>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-1.5 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={16} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;