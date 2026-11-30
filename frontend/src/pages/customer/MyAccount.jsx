
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import useAuthStore from "../../stores/authStore";
// import orderService from "../../services/orderService";

// function MyAccount() {
//   const user = useAuthStore((state) => state.user);
//   const updateProfile = useAuthStore((state) => state.updateProfile);

//   const [isEditing, setIsEditing] = useState(false);
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [saving, setSaving] = useState(false);

//   // Recent Orders States
//   const [recentOrders, setRecentOrders] = useState([]);
//   const [ordersLoading, setOrdersLoading] = useState(true);

//   // Sync user data
//   useEffect(() => {
//     setName(user?.name || "");
//     setPhone(user?.phone || "");
//   }, [user]);

//   // Fetch Recent Orders
//   useEffect(() => {
//     const fetchRecentOrders = async () => {
//       try {
//         setOrdersLoading(true);

//         const response = await orderService.getMyOrders();

//         const orders = response.orders || [];

//         // Sort orders by latest date
//         const sortedOrders = [...orders].sort(
//           (a, b) =>
//             new Date(b.createdAt) - new Date(a.createdAt)
//         );

//         // Show only latest 3 orders
//         setRecentOrders(sortedOrders.slice(0, 3));
//       } catch (error) {
//         console.error("Recent Orders Error:", error);

//         toast.error(
//           error.response?.data?.message ||
//             "Failed to load recent orders"
//         );
//       } finally {
//         setOrdersLoading(false);
//       }
//     };

//     fetchRecentOrders();
//   }, []);

//   // Edit profile
//   const handleEdit = () => {
//     setName(user?.name || "");
//     setPhone(user?.phone || "");
//     setIsEditing(true);
//   };

//   // Cancel editing
//   const handleCancel = () => {
//     setName(user?.name || "");
//     setPhone(user?.phone || "");
//     setIsEditing(false);
//   };

//   // Save profile
//   const handleSave = async (e) => {
//     e.preventDefault();

//     if (!name.trim()) {
//       toast.error("Name is required");
//       return;
//     }

//     const cleanedPhone = phone.trim();

//     if (cleanedPhone && !/^\+?[0-9]{7,15}$/.test(cleanedPhone)) {
//       toast.error("Please enter a valid phone number");
//       return;
//     }

//     try {
//       setSaving(true);

//       await updateProfile({
//         name: name.trim(),
//         phone: cleanedPhone,
//       });

//       setIsEditing(false);
//       toast.success("Profile updated successfully!");
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Failed to update profile"
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Format Date
//   const formatDate = (date) => {
//     if (!date) return "N/A";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // Format Currency
//   const formatPrice = (amount) => {
//     return Number(amount || 0).toLocaleString("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 2,
//     });
//   };

//   // Payment Status Styles
//   const getPaymentStatusStyle = (status) => {
//     switch (status?.toLowerCase()) {
//       case "paid":
//         return "bg-green-100 text-green-700";

//       case "pending":
//         return "bg-yellow-100 text-yellow-700";

//       case "failed":
//         return "bg-red-100 text-red-700";

//       case "refunded":
//         return "bg-gray-100 text-gray-700";

//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const userName =
//     user?.name || user?.fullName || user?.firstName || "Customer";

//   const userEmail = user?.email || "No email available";

//   const menuItems = [
//     {
//       title: "My Orders",
//       description: "View your order history and order status.",
//       icon: "📦",
//       link: "/my-orders",
//     },
//     {
//       title: "My Downloads",
//       description: "Access your purchased digital products.",
//       icon: "📥",
//       link: "/my-downloads",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-10">
//       <div className="mx-auto max-w-6xl">

//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">
//             My Account
//           </h1>

//           <p className="mt-2 text-gray-500">
//             Manage your profile, orders and purchased products.
//           </p>
//         </div>

//         {/* Profile Section */}
//         <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

//           {/* Profile Heading */}
//           <div className="mb-6 flex items-center justify-between">
//             <h2 className="text-xl font-semibold text-gray-900">
//               My Profile
//             </h2>

//             {!isEditing && (
//               <button
//                 onClick={handleEdit}
//                 className="rounded-lg border border-indigo-600 px-4 py-2
//                 text-sm font-medium text-indigo-600 transition
//                 hover:bg-indigo-50"
//               >
//                 ✏️ Edit Profile
//               </button>
//             )}
//           </div>

//           {/* Profile Header */}
//           <div className="mb-6 flex items-center gap-4">
//             <div
//               className="flex h-16 w-16 items-center justify-center
//               rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600"
//             >
//               {userName.charAt(0).toUpperCase()}
//             </div>

//             <div>
//               <h3 className="text-lg font-semibold text-gray-900">
//                 {userName}
//               </h3>

//               <p className="text-sm text-gray-500">
//                 {userEmail}
//               </p>

//               <span
//                 className="mt-1 inline-block rounded-full
//                 bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
//               >
//                 Active Customer
//               </span>
//             </div>
//           </div>

//           {/* Edit Profile Form */}
//           {isEditing ? (
//             <form onSubmit={handleSave} className="space-y-5">

//               {/* Name */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Full Name
//                 </label>

//                 <input
//                   type="text"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Enter your full name"
//                   disabled={saving}
//                   className="w-full rounded-lg border border-gray-300
//                   px-4 py-3 outline-none transition
//                   focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100
//                   disabled:bg-gray-100"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Email Address
//                 </label>

//                 <input
//                   type="email"
//                   value={userEmail}
//                   readOnly
//                   className="w-full rounded-lg border border-gray-200
//                   bg-gray-100 px-4 py-3 text-gray-500"
//                 />

//                 <p className="mt-1 text-xs text-gray-400">
//                   Email address cannot be changed.
//                 </p>
//               </div>

//               {/* Phone */}
//               <div>
//                 <label className="mb-2 block text-sm font-medium text-gray-700">
//                   Phone Number
//                 </label>

//                 <input
//                   type="tel"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   placeholder="Enter phone number"
//                   disabled={saving}
//                   className="w-full rounded-lg border border-gray-300
//                   px-4 py-3 outline-none transition
//                   focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100
//                   disabled:bg-gray-100"
//                 />
//               </div>

//               {/* Buttons */}
//               <div className="flex flex-wrap gap-3">
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="rounded-lg bg-indigo-600 px-5 py-3
//                   font-medium text-white transition hover:bg-indigo-700
//                   disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving ? "Saving..." : "Save Changes"}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleCancel}
//                   disabled={saving}
//                   className="rounded-lg border border-gray-300
//                   px-5 py-3 font-medium text-gray-700
//                   transition hover:bg-gray-100 disabled:opacity-60"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           ) : (
//             /* Profile Information */
//             <div className="grid gap-5 sm:grid-cols-2">

//               {/* Name */}
//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-sm text-gray-500">
//                   Full Name
//                 </p>

//                 <p className="mt-1 font-medium text-gray-900">
//                   {user?.name || "Not available"}
//                 </p>
//               </div>

//               {/* Email */}
//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-sm text-gray-500">
//                   Email Address
//                 </p>

//                 <p className="mt-1 break-all font-medium text-gray-900">
//                   {userEmail}
//                 </p>
//               </div>

//               {/* Phone */}
//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-sm text-gray-500">
//                   Phone Number
//                 </p>

//                 <p className="mt-1 font-medium text-gray-900">
//                   {user?.phone || "Not added"}
//                 </p>
//               </div>

//               {/* Role */}
//               <div className="rounded-xl bg-gray-50 p-4">
//                 <p className="text-sm text-gray-500">
//                   Account Type
//                 </p>

//                 <p className="mt-1 font-medium capitalize text-gray-900">
//                   {user?.role || "Customer"}
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Account Menu */}
//         <div className="mb-8 grid gap-6 sm:grid-cols-2">
//           {menuItems.map((item) => (
//             <Link
//               key={item.title}
//               to={item.link}
//               className="group rounded-2xl border border-gray-200
//               bg-white p-6 shadow-sm transition hover:-translate-y-1
//               hover:border-indigo-300 hover:shadow-md"
//             >
//               <div className="mb-4 text-3xl">
//                 {item.icon}
//               </div>

//               <h3
//                 className="text-lg font-semibold text-gray-900
//                 transition group-hover:text-indigo-600"
//               >
//                 {item.title}
//               </h3>

//               <p className="mt-2 text-sm text-gray-500">
//                 {item.description}
//               </p>

//               <p className="mt-4 text-sm font-medium text-indigo-600">
//                 View Details →
//               </p>
//             </Link>
//           ))}
//         </div>

//         {/* Recent Orders */}
//         <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

//           {/* Recent Orders Header */}
//           <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Recent Orders
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Your latest 3 purchases.
//               </p>
//             </div>

//             <Link
//               to="/my-orders"
//               className="text-sm font-medium text-indigo-600
//               transition hover:text-indigo-800"
//             >
//               View All Orders →
//             </Link>
//           </div>

//           {/* Loading */}
//           {ordersLoading && (
//             <div className="py-10 text-center">
//               <p className="text-gray-500">
//                 Loading recent orders...
//               </p>
//             </div>
//           )}

//           {/* Empty Orders */}
//           {!ordersLoading && recentOrders.length === 0 && (
//             <div className="py-10 text-center">
//               <div className="text-4xl">📦</div>

//               <h3 className="mt-3 font-semibold text-gray-900">
//                 No orders yet
//               </h3>

//               <p className="mt-2 text-sm text-gray-500">
//                 Your recent purchases will appear here.
//               </p>

//               <Link
//                 to="/products"
//                 className="mt-5 inline-block rounded-lg bg-indigo-600
//                 px-5 py-2.5 text-sm font-medium text-white
//                 transition hover:bg-indigo-700"
//               >
//                 Start Shopping
//               </Link>
//             </div>
//           )}

//           {/* Recent Orders List */}
//           {!ordersLoading && recentOrders.length > 0 && (
//             <div className="space-y-4">

//               {recentOrders.map((order) => (
//                 <div
//                   key={order._id}
//                   className="rounded-xl border border-gray-200 p-4
//                   transition hover:shadow-sm"
//                 >
//                   {/* Order Header */}
//                   <div className="flex flex-wrap items-start justify-between gap-3">

//                     <div>

//                       <p className="mt-2 text-sm text-gray-500">
//                         Ordered on {formatDate(order.createdAt)}
//                       </p>
//                     </div>

//                     {/* Payment Status */}
//                     <span
//                       className={`rounded-full px-3 py-1 text-xs
//                       font-semibold capitalize ${getPaymentStatusStyle(
//                         order.paymentStatus
//                       )}`}
//                     >
//                       {order.paymentStatus || "Unknown"}
//                     </span>
//                   </div>

//                   {/* Products */}
//                   <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">

//                     {order.items?.map((item, index) => (
//                       <div
//                         key={item._id || index}
//                         className="flex items-start justify-between gap-3"
//                       >
//                         <div>
//                           <p className="text-sm font-medium text-gray-800">
//                             {item.name}
//                           </p>

//                           <p className="mt-1 text-xs text-gray-500">
//                             Qty: {item.quantity}
//                           </p>
//                         </div>

//                         <p className="whitespace-nowrap text-sm font-medium text-gray-900">
//                           {formatPrice(
//                             item.price * item.quantity
//                           )}
//                         </p>
//                       </div>
//                     ))}

//                   </div>

//                   {/* Order Footer */}
//                   <div className="mt-4 flex flex-col gap-3 border-t
//                   border-gray-100 pt-4 sm:flex-row sm:items-center
//                   sm:justify-between">

//                     <div>
//                       <p className="text-xs text-gray-500">
//                         Order Total
//                       </p>

//                       <p className="mt-1 text-lg font-bold text-gray-900">
//                         {formatPrice(order.totalAmount)}
//                       </p>
//                     </div>

//                     <Link
//                       to={`/my-orders/${order._id}`}
//                       className="rounded-lg bg-indigo-600 px-5 py-2.5
//                       text-center text-sm font-medium text-white
//                       transition hover:bg-indigo-700"
//                     >
//                       View Details
//                     </Link>
//                   </div>

//                 </div>
//               ))}

//             </div>
//           )}

//         </div>

//       </div>
//     </div>
//   );
// }

// export default MyAccount;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Pencil,
  Package,
  Download,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";
import useAuthStore from "../../stores/authStore";
import orderService from "../../services/orderService";

function MyAccount() {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);

  // Recent Orders States
  const [recentOrders, setRecentOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  // Sync user data
  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

  // Fetch Recent Orders
  useEffect(() => {
    const fetchRecentOrders = async () => {
      try {
        setOrdersLoading(true);

        const response = await orderService.getMyOrders();

        const orders = response.orders || [];

        const sortedOrders = [...orders].sort(
          (a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );

        setRecentOrders(sortedOrders.slice(0, 3));
      } catch (error) {
        console.error("Recent Orders Error:", error);

        toast.error(
          error.response?.data?.message ||
            "Failed to load recent orders"
        );
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchRecentOrders();
  }, []);

  const handleEdit = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setIsEditing(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }

    const cleanedPhone = phone.trim();

    if (cleanedPhone && !/^\+?[0-9]{7,15}$/.test(cleanedPhone)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    try {
      setSaving(true);

      await updateProfile({
        name: name.trim(),
        phone: cleanedPhone,
      });

      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  };

  const getPaymentStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";

      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200/80";

      case "failed":
        return "bg-red-50 text-red-700 border-red-200/80";

      case "refunded":
        return "bg-zinc-100 text-zinc-700 border-zinc-200";

      default:
        return "bg-zinc-100 text-zinc-700 border-zinc-200";
    }
  };

  const userName =
    user?.name || user?.fullName || user?.firstName || "Customer";

  const userEmail = user?.email || "No email available";

  const menuItems = [
    {
      title: "My Orders",
      description: "Inspect past transactions, payment status, and order receipts.",
      icon: Package,
      link: "/my-orders",
    },
    {
      title: "My Downloads",
      description: "Access purchased files and track remaining download quotas.",
      icon: Download,
      link: "/my-downloads",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Account
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-950">
            My Account
          </h1>
          <p className="mt-1.5 text-sm text-zinc-500">
            Manage your profile details, orders, and digital product library.
          </p>
        </div>

        {/* Profile Card */}
        <div className="mb-8 rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-lg font-bold text-white">
                {userName.charAt(0).toUpperCase()}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-lg font-bold text-zinc-950">
                    {userName}
                  </h2>
                  <span className="rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    Active
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-zinc-500">{userEmail}</p>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={handleEdit}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 sm:text-sm"
              >
                <Pencil size={14} />
                Edit Profile
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  disabled={saving}
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15 disabled:bg-zinc-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={userEmail}
                  readOnly
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-100 px-4 text-sm text-zinc-500 outline-none"
                />
                <p className="mt-1 text-xs text-zinc-400">
                  Email address cannot be modified.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  disabled={saving}
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15 disabled:bg-zinc-100"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving && <Loader2 size={15} className="animate-spin" />}
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-60"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/60 p-4">
                <p className="text-xs font-medium text-zinc-500">Full Name</p>
                <p className="mt-1 text-sm font-semibold text-zinc-950">
                  {user?.name || "Not available"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/60 p-4">
                <p className="text-xs font-medium text-zinc-500">Email</p>
                <p className="mt-1 truncate text-sm font-semibold text-zinc-950">
                  {userEmail}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/60 p-4">
                <p className="text-xs font-medium text-zinc-500">Phone</p>
                <p className="mt-1 text-sm font-semibold text-zinc-950">
                  {user?.phone || "Not added"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/60 p-4">
                <p className="text-xs font-medium text-zinc-500">Account Role</p>
                <p className="mt-1 text-sm font-semibold capitalize text-zinc-950">
                  {user?.role || "Customer"}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Quick Navigation Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.link}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-indigo-600 transition group-hover:bg-indigo-50">
                    <Icon size={19} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-zinc-950 group-hover:text-indigo-600">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Open {item.title}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-zinc-950">
                Recent Orders
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">
                Your latest 3 transactions.
              </p>
            </div>

            <Link
              to="/my-orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 sm:text-sm"
            >
              View All Orders
              <ArrowRight size={14} />
            </Link>
          </div>

          {ordersLoading && (
            <div className="flex items-center justify-center py-10">
              <Loader2 size={22} className="animate-spin text-indigo-600" />
              <span className="ml-2.5 text-sm text-zinc-500">
                Loading recent orders...
              </span>
            </div>
          )}

          {!ordersLoading && recentOrders.length === 0 && (
            <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 py-10 text-center">
              <h3 className="text-sm font-semibold text-zinc-900">
                No orders yet
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Your recent purchases will appear here.
              </p>
              <Link
                to="/products"
                className="mt-4 inline-flex rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
              >
                Browse Products
              </Link>
            </div>
          )}

          {!ordersLoading && recentOrders.length > 0 && (
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="rounded-xl border border-zinc-200/80 p-4 transition hover:border-zinc-300 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium text-zinc-500">
                      Ordered on {formatDate(order.createdAt)}
                    </p>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getPaymentStatusStyle(
                        order.paymentStatus
                      )}`}
                    >
                      {order.paymentStatus || "Unknown"}
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5 border-t border-zinc-100 pt-3.5">
                    {order.items?.map((item, index) => (
                      <div
                        key={item._id || index}
                        className="flex items-start justify-between gap-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-zinc-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-500">
                            Qty: {item.quantity}
                          </p>
                        </div>

                        <p className="whitespace-nowrap font-semibold tabular-nums text-zinc-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="text-xs text-zinc-500">Total: </span>
                      <span className="text-base font-bold tabular-nums text-zinc-950">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>

                    <Link
                      to={`/my-orders/${order._id}`}
                      className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyAccount;