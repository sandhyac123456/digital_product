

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
    `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-all duration-150 ${
      isActive
        ? "bg-[#f5efed] font-semibold text-[#4A2530] ring-1 ring-[#e5d9d5]"
        : "font-medium text-zinc-600 hover:bg-[#f6f3f1] hover:text-[#241b1d]"
    }`;

  return (
    <aside className="flex h-full w-64 flex-col border-r border-[#e8e2df] bg-white text-[#241b1d] select-none">
      {/* Dynamic Store Branding */}
      <div className="border-b border-[#e8e2df] px-4 py-4">
        <div className="flex items-center gap-3">
          {storeSettings.storeLogo ? (
            <img
              src={storeSettings.storeLogo}
              alt={storeSettings.storeName}
              className="h-9 w-9 shrink-0 rounded-xl border border-[#e5d9d5] bg-[#faf9f8] object-contain p-1"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4A2530] text-sm font-bold text-white">
              {storeSettings.storeName?.charAt(0)?.toUpperCase() || "D"}
            </div>
          )}

          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-[#241b1d]">
              {storeSettings.storeName}
            </h1>
            <p className="text-[11px] font-medium text-[#8b626b]">
              Admin Workspace
            </p>
          </div>
        </div>
      </div>

      {/* Navigation (no-scrollbar keeps scroll clean on short screens) */}
      <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="mb-1.5 px-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8b626b]">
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
        <div className="my-3 border-t border-[#e8e2df]" />

        <p className="mb-1.5 px-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8b626b]">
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
      <div className="border-t border-[#e8e2df] p-3">
        <NavLink
          to="/admin/profile"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-xl border border-[#e8e2df] bg-[#faf9f8] px-3 py-2.5 transition hover:border-[#c7aab0] hover:bg-[#f6f3f1]"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#4A2530] text-xs font-bold text-white">
            {(user?.name || "A").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-[#241b1d]">
              {user?.name || "Admin Account"}
            </p>
            <p className="truncate text-[11px] text-zinc-500">
              {user?.email || "Store administrator"}
            </p>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-1.5 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-zinc-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={16} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;