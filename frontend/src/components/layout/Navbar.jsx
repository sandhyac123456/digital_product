
// // import { useState, useEffect } from "react";
// // import { getStoreSettings } from "../../services/storeSettingsService";
// // import { Link, NavLink, useNavigate } from "react-router-dom";
// // import {
// //   ShoppingCart,
// //   Menu,
// //   X,
// // } from "lucide-react";

// // import useCartStore from "../../stores/cartStore";
// // import useAuthStore from "../../stores/authStore";

// // function Navbar() {
// //   const [menuOpen, setMenuOpen] = useState(false);
// // const [storeSettings, setStoreSettings] = useState({
// //   storeName: "DigitalMarket",
// //   storeLogo: "",
// // });
// //   const totalItems = useCartStore((state) => state.getTotalItems());

// //   const user = useAuthStore((state) => state.user);
// //   const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
// //   const logout = useAuthStore((state) => state.logout);

// //   const navigate = useNavigate();

// //  useEffect(() => {
// //   const fetchStoreSettings = async () => {
// //     try {
// //       const response = await getStoreSettings();

// //       if (response.success && response.settings) {
// //         setStoreSettings({
// //           storeName: response.settings.storeName || "DigitalMarket",
// //           storeLogo: response.settings.storeLogo || "",
// //         });
// //       }
// //     } catch (error) {
// //       console.error("Failed to fetch store settings:", error);
// //     }
// //   };

// //   // Initial settings fetch
// //   fetchStoreSettings();

// //   // Listen for store settings changes
// //   window.addEventListener("store-settings-updated", fetchStoreSettings);

// //   // Cleanup
// //   return () => {
// //     window.removeEventListener("store-settings-updated", fetchStoreSettings);
// //   };
// // }, []);

// //   const handleLogout = async () => {
// //     await logout();
// //     setMenuOpen(false);
// //     navigate("/");
// //   };

// //   const navClass = ({ isActive }) =>
// //     `block py-2 text-sm font-medium transition-colors duration-200 ${
// //       isActive
// //         ? "text-indigo-600 font-semibold"
// //         : "text-gray-700 hover:text-indigo-600"
// //     }`;

// //   const handleNavClick = () => {
// //     setMenuOpen(false);
// //   };

// //   return (
// //     <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
// //       <div className="mx-auto max-w-7xl px-4 sm:px-6">

// //         {/* Main Navbar */}
// //         <div className="flex h-16 items-center justify-between">

// //           {/* Dynamic Store Logo */}
// // <Link
// //   to="/"
// //   onClick={handleNavClick}
// //   className="flex items-center gap-2 text-xl font-bold text-indigo-600 sm:text-2xl"
// // >
// //   {storeSettings.storeLogo && (
// //     <img
// //   src={storeSettings.storeLogo}
// //   alt={storeSettings.storeName}
// //   className="h-14 w-14 object-contain sm:h-16 sm:w-16"
// // />
// //   )}

// //   {/* <span>{storeSettings.storeName}</span> */}
// // </Link>

// //           {/* Desktop Navigation */}
// //           <div className="hidden items-center gap-8 md:flex">
// //             <NavLink to="/" end className={navClass}>
// //               Home
// //             </NavLink>

// //             <NavLink to="/products" className={navClass}>
// //               Products
// //             </NavLink>

// //             <NavLink to="/categories" end className={navClass}>
// //               Categories
// //             </NavLink>
// //           </div>

// //           {/* Desktop Right Side */}
// //           <div className="hidden items-center gap-4 md:flex">

// //             {/* Cart */}
// //             <Link
// //               to="/cart"
// //               className="relative text-gray-700 transition hover:text-indigo-600"
// //             >
// //               <ShoppingCart size={21} />

// //               {totalItems > 0 && (
// //                 <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
// //                   {totalItems}
// //                 </span>
// //               )}
// //             </Link>

// //             {!isAuthenticated ? (
// //               <>
// //                 <Link
// //                   to="/login"
// //                   className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
// //                 >
// //                   Login
// //                 </Link>

// //                 <Link
// //                   to="/register"
// //                   className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
// //                 >
// //                   Get Started
// //                 </Link>
// //               </>
// //             ) : (
// //               <>
// //                 <span className="text-sm text-gray-700">
// //                   Hi, {user?.name || user?.email}
// //                 </span>

// //                 <Link
// //                   to="/customer/myaccount"
// //                   className="rounded-lg border border-indigo-600 px-4 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
// //                 >
// //                   My Account
// //                 </Link>

// //                 <button
// //                   onClick={handleLogout}
// //                   className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
// //                 >
// //                   Logout
// //                 </button>
// //               </>
// //             )}
// //           </div>

// //           {/* Mobile Right Side */}
// //           <div className="flex items-center gap-3 md:hidden">

// //             {/* Mobile Cart */}
// //             <Link
// //               to="/cart"
// //               onClick={handleNavClick}
// //               className="relative text-gray-700"
// //             >
// //               <ShoppingCart size={21} />

// //               {totalItems > 0 && (
// //                 <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
// //                   {totalItems}
// //                 </span>
// //               )}
// //             </Link>

// //             {/* Menu Toggle */}
// //             <button
// //               onClick={() => setMenuOpen(!menuOpen)}
// //               className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100"
// //               aria-label="Toggle navigation menu"
// //             >
// //               {menuOpen ? <X size={24} /> : <Menu size={24} />}
// //             </button>
// //           </div>
// //         </div>

// //         {/* Mobile Menu */}
// //         {menuOpen && (
// //           <div className="border-t border-gray-200 py-4 md:hidden">

// //             {/* Navigation Links */}
// //             <div className="flex flex-col gap-2">
// //               <NavLink
// //                 to="/"
// //                 end
// //                 className={navClass}
// //                 onClick={handleNavClick}
// //               >
// //                 Home
// //               </NavLink>

// //               <NavLink
// //                 to="/products"
// //                 className={navClass}
// //                 onClick={handleNavClick}
// //               >
// //                 Products
// //               </NavLink>

// //               <NavLink
// //                 to="/categories"
// //                 end
// //                 className={navClass}
// //                 onClick={handleNavClick}
// //               >
// //                 Categories
// //               </NavLink>
// //             </div>

// //             {/* Mobile Authentication */}
// //             <div className="mt-4 border-t border-gray-200 pt-4">

// //               {!isAuthenticated ? (
// //                 <div className="flex flex-col gap-3">
// //                   <Link
// //                     to="/login"
// //                     onClick={handleNavClick}
// //                     className="rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium transition hover:bg-gray-100"
// //                   >
// //                     Login
// //                   </Link>

// //                   <Link
// //                     to="/register"
// //                     onClick={handleNavClick}
// //                     className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-indigo-700"
// //                   >
// //                     Get Started
// //                   </Link>
// //                 </div>
// //               ) : (
// //                 <div className="flex flex-col gap-3">

// //                   <div className="text-sm text-gray-700">
// //                     Hi, {user?.name || user?.email}
// //                   </div>

// //                   <Link
// //                     to="/customer/myaccount"
// //                     onClick={handleNavClick}
// //                     className="rounded-lg border border-indigo-600 px-4 py-2 text-center text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
// //                   >
// //                     My Account
// //                   </Link>

// //                   <button
// //                     onClick={handleLogout}
// //                     className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
// //                   >
// //                     Logout
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </nav>
// //   );
// // }

// // export default Navbar;


// import { useState, useEffect } from "react";
// import { getStoreSettings } from "../../services/storeSettingsService";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import {
//   ShoppingBag,
//   Menu,
//   X,
//   User,
//   LogOut,
//   ArrowUpRight,
// } from "lucide-react";

// import useCartStore from "../../stores/cartStore";
// import useAuthStore from "../../stores/authStore";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [storeSettings, setStoreSettings] = useState({
//     storeName: "DigitalMarket",
//     storeLogo: "",
//   });

//   const totalItems = useCartStore((state) => state.getTotalItems());
//   const user = useAuthStore((state) => state.user);
//   const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
//   const logout = useAuthStore((state) => state.logout);

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchStoreSettings = async () => {
//       try {
//         const response = await getStoreSettings();

//         if (response.success && response.settings) {
//           setStoreSettings({
//             storeName: response.settings.storeName || "DigitalMarket",
//             storeLogo: response.settings.storeLogo || "",
//           });
//         }
//       } catch (error) {
//         console.error("Failed to fetch store settings:", error);
//       }
//     };

//     fetchStoreSettings();
//     window.addEventListener("store-settings-updated", fetchStoreSettings);

//     return () => {
//       window.removeEventListener("store-settings-updated", fetchStoreSettings);
//     };
//   }, []);

//   const handleLogout = async () => {
//     await logout();
//     setMenuOpen(false);
//     navigate("/");
//   };

//   const navClass = ({ isActive }) =>
//     `relative py-1 text-sm font-medium transition-colors duration-150 ${
//       isActive
//         ? "text-zinc-950 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-indigo-600"
//         : "text-zinc-600 hover:text-zinc-950"
//     }`;

//   const mobileNavClass = ({ isActive }) =>
//     `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
//       isActive
//         ? "bg-indigo-50 text-indigo-700 font-semibold"
//         : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
//     }`;

//   const handleNavClick = () => {
//     setMenuOpen(false);
//   };

//   const displayName = user?.name || user?.email?.split("@")[0] || "Account";

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="flex h-16 items-center justify-between gap-4">
//           {/* Brand Logo */}
//           <Link
//             to="/"
//             onClick={handleNavClick}
//             className="flex shrink-0 items-center gap-2.5 text-zinc-950"
//           >
//             {storeSettings.storeLogo ? (
//               <img
//                 src={storeSettings.storeLogo}
//                 alt={storeSettings.storeName}
//                 className="h-9 w-auto max-w-[140px] object-contain sm:h-10"
//               />
//             ) : (
//               <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950 text-sm font-bold text-white">
//                 {storeSettings.storeName?.charAt(0)?.toUpperCase() || "D"}
//               </span>
//             )}
//             <span className="text-base font-bold tracking-tight text-zinc-950 sm:text-lg">
//               {storeSettings.storeName}
//             </span>
//           </Link>

//           {/* Desktop Center Navigation */}
//           <nav className="hidden items-center gap-8 md:flex">
//             <NavLink to="/" end className={navClass}>
//               Home
//             </NavLink>
//             <NavLink to="/products" className={navClass}>
//               Browse Products
//             </NavLink>
//             <NavLink to="/categories" end className={navClass}>
//               Categories
//             </NavLink>
//           </nav>

//           {/* Desktop Right Actions */}
//           <div className="hidden items-center gap-3 md:flex">
//             <Link
//               to="/cart"
//               aria-label="Shopping Cart"
//               className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
//             >
//               <ShoppingBag size={18} />
//               {totalItems > 0 && (
//                 <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[11px] font-semibold text-white">
//                   {totalItems}
//                 </span>
//               )}
//             </Link>

//             {!isAuthenticated ? (
//               <>
//                 <Link
//                   to="/login"
//                   className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
//                 >
//                   Sign in
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
//                 >
//                   Get Started
//                   <ArrowUpRight size={15} />
//                 </Link>
//               </>
//             ) : (
//               <div className="flex items-center gap-2.5 pl-1">
//                 <Link
//                   to="/customer/myaccount"
//                   className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2 text-sm font-medium text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100"
//                 >
//                   <User size={15} className="text-indigo-600" />
//                   <span className="max-w-[120px] truncate">{displayName}</span>
//                 </Link>

//                 <button
//                   onClick={handleLogout}
//                   title="Logout"
//                   className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
//                 >
//                   <LogOut size={15} />
//                   <span>Logout</span>
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Mobile Right Controls */}
//           <div className="flex items-center gap-2 md:hidden">
//             <Link
//               to="/cart"
//               onClick={handleNavClick}
//               aria-label="Shopping Cart"
//               className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700"
//             >
//               <ShoppingBag size={18} />
//               {totalItems > 0 && (
//                 <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[11px] font-semibold text-white">
//                   {totalItems}
//                 </span>
//               )}
//             </Link>

//             <button
//               onClick={() => setMenuOpen(!menuOpen)}
//               className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50"
//               aria-label="Toggle navigation menu"
//             >
//               {menuOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation Drawer */}
//       {menuOpen && (
//         <div className="border-t border-zinc-200 bg-white px-4 pb-5 pt-3 md:hidden">
//           <div className="space-y-1">
//             <NavLink to="/" end className={mobileNavClass} onClick={handleNavClick}>
//               Home
//             </NavLink>
//             <NavLink to="/products" className={mobileNavClass} onClick={handleNavClick}>
//               Browse Products
//             </NavLink>
//             <NavLink to="/categories" end className={mobileNavClass} onClick={handleNavClick}>
//               Categories
//             </NavLink>
//           </div>

//           <div className="mt-4 border-t border-zinc-100 pt-4">
//             {!isAuthenticated ? (
//               <div className="grid grid-cols-2 gap-2.5">
//                 <Link
//                   to="/login"
//                   onClick={handleNavClick}
//                   className="rounded-lg border border-zinc-200 px-4 py-2.5 text-center text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
//                 >
//                   Sign in
//                 </Link>
//                 <Link
//                   to="/register"
//                   onClick={handleNavClick}
//                   className="rounded-lg bg-zinc-950 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-zinc-800"
//                 >
//                   Get Started
//                 </Link>
//               </div>
//             ) : (
//               <div className="space-y-2.5">
//                 <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2">
//                   <span className="text-xs text-zinc-500">Signed in as</span>
//                   <span className="text-sm font-medium text-zinc-900">
//                     {user?.name || user?.email}
//                   </span>
//                 </div>

//                 <div className="grid grid-cols-2 gap-2.5">
//                   <Link
//                     to="/customer/myaccount"
//                     onClick={handleNavClick}
//                     className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
//                   >
//                     My Account
//                   </Link>
//                   <button
//                     onClick={handleLogout}
//                     className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

// export default Navbar;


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

  // Role based dashboard
  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "seller"
      ? "/seller/dashboard"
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
                  to="/customer/myaccount"
                  className="whitespace-nowrap rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50"
                >
                  Profile
                </Link>

                {/* Dashboard */}
                <Link
                  to="/seller/dashboard"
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
                  to="/profile"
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
