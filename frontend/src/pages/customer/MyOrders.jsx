// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import orderService from "../../services/orderService";

// function MyOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch Orders
//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         setLoading(true);

//         const response = await orderService.getMyOrders();

//         setOrders(response.orders || []);
//       } catch (error) {
//         console.error("Fetch Orders Error:", error);

//         setError(
//           error.response?.data?.message || "Failed to fetch orders."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, []);

//   // Order Counts
//   const totalOrders = orders.length;

//   const completedOrders = orders.filter(
//     (order) => order.orderStatus === "completed"
//   ).length;

//   const pendingOrders = orders.filter(
//     (order) => order.orderStatus === "pending"
//   ).length;

//   // Date Format
//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl">

//         {/* Header */}
//         <div className="mb-8">
//           <Link
//             to="/customer/myaccount"
//             className="text-sm text-indigo-600 hover:text-indigo-700"
//           >
//             ← Back to Account
//           </Link>

//           <h1 className="mt-4 text-3xl font-bold text-gray-900">
//             My Orders
//           </h1>

//           <p className="mt-2 text-gray-500">
//             Track and manage all your purchases.
//           </p>
//         </div>

//         {/* Order Summary */}
//         <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

//           <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
//             <p className="text-sm text-gray-500">Total Orders</p>
//             <h2 className="mt-2 text-3xl font-bold text-gray-900">
//               {totalOrders}
//             </h2>
//           </div>

//           <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
//             <p className="text-sm text-gray-500">Completed Orders</p>
//             <h2 className="mt-2 text-3xl font-bold text-green-600">
//               {completedOrders}
//             </h2>
//           </div>

//           <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
//             <p className="text-sm text-gray-500">Pending Orders</p>
//             <h2 className="mt-2 text-3xl font-bold text-orange-500">
//               {pendingOrders}
//             </h2>
//           </div>

//         </div>

//         {/* Digital Downloads Banner */}
// <div className="mb-8 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-6 sm:p-8">

//   <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

//     <div className="flex items-start gap-4">

//       <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
//         📥
//       </div>

//       <div>
//         <h2 className="text-xl font-bold text-gray-900">
//           Your Digital Purchases
//         </h2>

//         <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
//           Purchased digital products are available for download.
//           You can access your files anytime from your downloads section.
//         </p>

//         <p className="mt-2 text-sm font-medium text-indigo-600">
//           🔒 Secure downloads with limited download access
//         </p>
//       </div>

//     </div>

//     <Link
//       to="/my-downloads"
//       className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
//     >
//       <span>View My Downloads</span>
//       <span>→</span>
//     </Link>

//   </div>
// </div>

//         {/* Orders Section */}
//         <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">

//           <h2 className="text-xl font-semibold text-gray-900">
//             Order History
//           </h2>

//           {/* Loading */}
//           {loading && (
//             <div className="py-16 text-center">
//               <p className="text-gray-500">Loading your orders...</p>
//             </div>
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <div className="py-10 text-center">
//               <p className="text-red-600">{error}</p>
//             </div>
//           )}

//           {/* Empty Orders */}
//           {!loading && !error && orders.length === 0 && (
//             <div className="py-16 text-center">

//               <div className="text-5xl">📦</div>

//               <h3 className="mt-4 text-lg font-semibold text-gray-900">
//                 No orders found
//               </h3>

//               <p className="mt-2 text-sm text-gray-500">
//                 You haven't purchased any products yet.
//               </p>

//               <Link
//                 to="/products"
//                 className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
//               >
//                 Start Shopping
//               </Link>

//             </div>
//           )}

//           {/* Orders List */}
//           {!loading && !error && orders.length > 0 && (
//             <div className="mt-6 space-y-5">

//               {orders.map((order) => (
//                 <div
//                   key={order._id}
//                   className="rounded-xl border border-gray-200 p-5 hover:shadow-sm transition"
//                 >

        

//                   {/* Products */}
//                   <div className=" pt-4 space-y-3">

//                     {order.items.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex justify-between gap-4"
//                       >
//                         <div>
//                           <p className="font-medium text-gray-800">
//                             {item.name}
//                           </p>

//                           <p className="text-sm text-gray-500">
//                             Quantity: {item.quantity}
//                           </p>
//                         </div>

//                         <p className="font-medium text-gray-900">
//                           ₹{item.price * item.quantity}
//                         </p>
//                       </div>
//                     ))}

//                   </div>

//                   {/* Order Footer */}
//                   <div className="mt-5 flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">

//                     <div>
//                       <p className="text-sm text-gray-500">
//                         Payment Status:{" "}
//                         <span className="font-medium text-green-600">
//                           {order.paymentStatus}
//                         </span>
//                       </p>

//                       <p className="mt-1 text-lg font-bold text-gray-900">
//                         Total: ₹{order.totalAmount}
//                       </p>
//                     </div>

//                     <Link
//                       to={`/my-orders/${order._id}`}
//                       className="rounded-lg bg-indigo-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-indigo-700 transition"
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

// export default MyOrders;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Loader2,
  Package,
} from "lucide-react";
import orderService from "../../services/orderService";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        const response = await orderService.getMyOrders();

        setOrders(response.orders || []);
      } catch (error) {
        console.error("Fetch Orders Error:", error);

        setError(
          error.response?.data?.message || "Failed to fetch orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const totalOrders = orders.length;

  const completedOrders = orders.filter(
    (order) => order.orderStatus === "completed"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending"
  ).length;

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#faf9f8]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/customer/myaccount"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-[#4A2530]"
          >
            <ArrowLeft size={16} />
            Back to Account
          </Link>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#241b1d]">
            My Orders
          </h1>
          <p className="mt-1.5 text-sm text-zinc-500">
            Track your purchases, payment status, and order receipts.
          </p>
        </div>

        {/* Summary Strip */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Orders
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tabular-nums text-[#241b1d]">
              {totalOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Completed
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tabular-nums text-emerald-700">
              {completedOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Pending
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tabular-nums text-amber-600">
              {pendingOrders}
            </h2>
          </div>
        </div>

        {/* Downloads Shortcut Banner */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5efed] text-[#4A2530]">
              <Download size={19} />
            </div>

            <div>
              <h2 className="text-base font-bold text-[#241b1d]">
                Ready to download your files?
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-500 sm:text-sm">
                Purchased digital items are managed in your My Downloads library.
              </p>
            </div>
          </div>

          <Link
            to="/my-downloads"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#4A2530] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#351923] sm:text-sm"
          >
            My Downloads
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Orders History */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-7">
          <h2 className="text-lg font-bold text-[#241b1d]">Order History</h2>

          {loading && (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={24} className="animate-spin text-[#4A2530]" />
              <span className="ml-2.5 text-sm text-zinc-500">
                Loading your orders...
              </span>
            </div>
          )}

          {!loading && error && (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-red-600">{error}</p>
            </div>
          )}

          {!loading && !error && orders.length === 0 && (
            <div className="py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e5d9d5] bg-[#f5efed] text-[#4A2530]">
                <Package size={22} />
              </div>

              <h3 className="mt-4 text-base font-semibold text-[#241b1d]">
                No orders found
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                You haven&apos;t purchased any products yet.
              </p>

              <Link
                to="/products"
                className="mt-5 inline-flex rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
              >
                Explore Products
              </Link>
            </div>
          )}

          {!loading && !error && orders.length > 0 && (
            <div className="mt-5 space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="rounded-xl border border-zinc-200/80 p-4 transition hover:border-[#c7aab0] sm:p-5"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>Order #{order._id?.slice(-8)?.toUpperCase()}</span>
                    {order.createdAt && (
                      <span>{formatDate(order.createdAt)}</span>
                    )}
                  </div>

                  <div className="space-y-3 border-t border-zinc-100 pt-3.5">
                    {order.items.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-start justify-between gap-4 text-sm"
                      >
                        <div>
                          <p className="font-semibold text-[#241b1d]">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="whitespace-nowrap font-semibold tabular-nums text-[#241b1d]">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-4">
                      <div>
                        <span className="text-xs text-zinc-500">Payment: </span>
                        <span className="text-xs font-semibold capitalize text-emerald-700">
                          {order.paymentStatus}
                        </span>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-500">Total: </span>
                        <span className="text-base font-bold tabular-nums text-[#241b1d]">
                          ₹{order.totalAmount}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/my-orders/${order._id}`}
                      className="inline-flex items-center justify-center rounded-xl bg-[#4A2530] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#351923]"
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

export default MyOrders;