// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import orderService from "../../services/orderService";

// function OrderDetails() {
//   const { orderId } = useParams();

//   const [order, setOrder] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch single order
//   useEffect(() => {
//     const fetchOrder = async () => {
//       try {
//         setLoading(true);

//         const response = await orderService.getMyOrderById(orderId);

//         setOrder(response.order);
//       } catch (error) {
//         console.error("Order Details Error:", error);

//         setError(
//           error.response?.data?.message || "Failed to load order details."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrder();
//   }, [orderId]);

//   // Format Date
//   const formatDate = (date) => {
//     return new Date(date).toLocaleString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   // Status Styling
//   const getStatusStyle = (status) => {
//     switch (status) {
//       case "completed":
//         return "bg-green-100 text-green-700";

//       case "pending":
//         return "bg-yellow-100 text-yellow-700";

//       case "cancelled":
//         return "bg-red-100 text-red-700";

//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const getPaymentStyle = (status) => {
//     switch (status) {
//       case "paid":
//         return "text-green-600";

//       case "pending":
//         return "text-yellow-600";

//       case "failed":
//         return "text-red-600";

//       case "refunded":
//         return "text-blue-600";

//       default:
//         return "text-gray-600";
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-5xl">

//         {/* Back Button */}
//         <Link
//           to="/my-orders"
//           className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
//         >
//           ← Back to My Orders
//         </Link>

//         {/* Header */}
//         <div className="mt-6 mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">
//             Order Details
//           </h1>

//           <p className="mt-2 text-gray-500">
//             View complete information about your order.
//           </p>
//         </div>

//         {/* Loading */}
//         {loading && (
//           <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
//             <p className="text-gray-500">Loading order details...</p>
//           </div>
//         )}

//         {/* Error */}
//         {!loading && error && (
//           <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
//             <p className="text-red-600">{error}</p>
//           </div>
//         )}

//         {/* Order Content */}
//         {!loading && !error && order && (
//           <>
//             {/* Order Information */}
//             <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">

//               <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

//                 <div>
//                   <p className="text-sm text-gray-500">Order ID</p>

//                   <h2 className="mt-1 text-lg font-semibold text-gray-900 break-all">
//                     {order._id}
//                   </h2>
//                 </div>

//                 <span
//                   className={`w-fit rounded-full px-4 py-1.5 text-sm font-medium capitalize ${getStatusStyle(
//                     order.orderStatus
//                   )}`}
//                 >
//                   {order.orderStatus}
//                 </span>

//               </div>

//               <div className="my-6 border-t border-gray-200" />

//               {/* Order Date & Payment */}
//               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

//                 <div>
//                   <p className="text-sm text-gray-500">Order Date</p>

//                   <p className="mt-1 font-medium text-gray-900">
//                     {order.createdAt ? formatDate(order.createdAt) : "N/A"}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-sm text-gray-500">Payment Status</p>

//                   <p
//                     className={`mt-1 font-medium capitalize ${getPaymentStyle(
//                       order.paymentStatus
//                     )}`}
//                   >
//                     {order.paymentStatus}
//                   </p>
//                 </div>

//               </div>

//             </div>

//             {/* Products */}
//             <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">

//               <h2 className="text-xl font-semibold text-gray-900">
//                 Ordered Products
//               </h2>

//               <div className="mt-6 space-y-5">

//                 {order.items?.map((item) => (
//                   <div
//                     key={item._id}
//                     className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between"
//                   >

//                     <div className="flex gap-4">

//                       {/* Product Image */}
//                       {item.product?.images?.[0] ? (
//                         <img
//                           src={item.product.images[0]}
//                           alt={item.name}
//                           className="h-20 w-20 rounded-lg object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gray-100 text-3xl">
//                           📦
//                         </div>
//                       )}

//                       {/* Product Information */}
//                       <div>
//                         <h3 className="font-semibold text-gray-900">
//                           {item.name || item.product?.name}
//                         </h3>

//                         <p className="mt-1 text-sm text-gray-500">
//                           Quantity: {item.quantity}
//                         </p>

//                         <p className="mt-1 text-sm text-gray-500">
//                           Price: ₹{item.price}
//                         </p>
//                       </div>

//                     </div>

//                     {/* Item Total */}
//                     <div className="font-semibold text-gray-900">
//                       ₹{item.price * item.quantity}
//                     </div>

//                   </div>
//                 ))}

//               </div>

//             </div>

//             {/* Payment Summary */}
//             <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">

//               <h2 className="text-xl font-semibold text-gray-900">
//                 Payment Summary
//               </h2>

//               <div className="mt-6 space-y-3">

//                 <div className="flex justify-between text-gray-600">
//                   <span>Subtotal</span>
//                   <span>₹{order.totalAmount}</span>
//                 </div>

//                 <div className="flex justify-between text-gray-600">
//                   <span>Discount</span>
//                   <span>₹0</span>
//                 </div>

//                 <div className="border-t border-gray-200 pt-4" />

//                 <div className="flex justify-between text-lg font-semibold text-gray-900">
//                   <span>Total Amount</span>
//                   <span>₹{order.totalAmount}</span>
//                 </div>

//               </div>

//             </div>
//           </>
//         )}

//         {/* Footer Actions */}
//         <div className="mt-6 flex flex-wrap gap-3">

//           <Link
//             to="/my-orders"
//             className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
//           >
//             Back to Orders
//           </Link>

//           <Link
//             to="/products"
//             className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
//           >
//             Continue Shopping
//           </Link>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default OrderDetails;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Package } from "lucide-react";
import orderService from "../../services/orderService";

function OrderDetails() {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);

        const response = await orderService.getMyOrderById(orderId);

        setOrder(response.order);
      } catch (error) {
        console.error("Order Details Error:", error);

        setError(
          error.response?.data?.message || "Failed to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";

      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200/80";

      case "cancelled":
        return "bg-red-50 text-red-700 border-red-200/80";

      default:
        return "bg-zinc-100 text-zinc-700 border-zinc-200";
    }
  };

  const getPaymentStyle = (status) => {
    switch (status) {
      case "paid":
        return "text-emerald-700";

      case "pending":
        return "text-amber-600";

      case "failed":
        return "text-red-600";

      case "refunded":
        return "text-indigo-600";

      default:
        return "text-zinc-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Link
          to="/my-orders"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
        >
          <ArrowLeft size={16} />
          Back to My Orders
        </Link>

        <div className="mt-4 mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            Order Details
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Complete breakdown of your order items, payment status, and total.
          </p>
        </div>

        {loading && (
          <div className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-white p-12">
            <Loader2 size={24} className="animate-spin text-indigo-600" />
            <span className="ml-2.5 text-sm text-zinc-500">
              Loading order details...
            </span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50/70 p-8 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
          </div>
        )}

        {!loading && !error && order && (
          <div className="space-y-6">
            {/* Metadata Card */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-zinc-100 pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Order ID
                  </p>
                  <h2 className="mt-1 break-all font-mono text-sm font-semibold text-zinc-950 sm:text-base">
                    {order._id}
                  </h2>
                </div>

                <span
                  className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                    order.orderStatus
                  )}`}
                >
                  {order.orderStatus}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-zinc-500">Order Date</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900">
                    {order.createdAt ? formatDate(order.createdAt) : "N/A"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500">Payment Status</p>
                  <p
                    className={`mt-1 text-sm font-semibold capitalize ${getPaymentStyle(
                      order.paymentStatus
                    )}`}
                  >
                    {order.paymentStatus}
                  </p>
                </div>
              </div>
            </div>

            {/* Line Items */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
              <h2 className="text-lg font-bold text-zinc-950">
                Ordered Products
              </h2>

              <div className="mt-5 divide-y divide-zinc-100">
                {order.items?.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      {item.product?.images?.[0] ? (
                        <img
                          src={item.product.images[0]}
                          alt={item.name}
                          className="h-16 w-20 shrink-0 rounded-lg bg-zinc-100 object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-400">
                          <Package size={20} />
                        </div>
                      )}

                      <div>
                        <h3 className="text-sm font-semibold text-zinc-950 sm:text-base">
                          {item.name || item.product?.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          Qty: {item.quantity} · ₹{item.price} each
                        </p>
                      </div>
                    </div>

                    <div className="text-sm font-bold tabular-nums text-zinc-950 sm:text-base">
                      ₹{item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
              <h2 className="text-lg font-bold text-zinc-950">
                Payment Summary
              </h2>

              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="tabular-nums">₹{order.totalAmount}</span>
                </div>

                <div className="flex justify-between text-zinc-600">
                  <span>Discount</span>
                  <span className="tabular-nums">₹0</span>
                </div>

                <div className="border-t border-zinc-200 pt-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-bold text-zinc-950">
                      Total Amount
                    </span>
                    <span className="text-xl font-extrabold tabular-nums text-zinc-950">
                      ₹{order.totalAmount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/my-orders"
            className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Back to Orders
          </Link>

          <Link
            to="/my-downloads"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Go to Downloads
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;