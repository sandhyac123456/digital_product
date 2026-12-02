// import { useLocation, useNavigate } from "react-router-dom";

// const PaymentSuccess = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const paymentData = location.state;

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
//       <div className="bg-white w-full max-w-lg rounded-2xl shadow-sm p-8 text-center">

//         {/* Success Icon */}
//         <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-5">
//           <span className="text-green-600 text-4xl">✓</span>
//         </div>

//         {/* Heading */}
//         <h1 className="text-3xl font-bold text-gray-900">
//           Payment Successful!
//         </h1>

//         <p className="text-gray-500 mt-3">
//           Your payment has been completed successfully.
//           Your order is confirmed.
//         </p>

//         {/* Payment Details */}
//         <div className="bg-gray-50 rounded-xl p-5 mt-6 text-left space-y-3">

//           <div className="flex justify-between">
//             <span className="text-gray-500">Payment ID</span>
//             <span className="font-medium break-all">
//               {paymentData?.paymentId || "N/A"}
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">Order ID</span>
//             <span className="font-medium break-all">
//               {paymentData?.orderId || "N/A"}
//             </span>
//           </div>

//           <div className="flex justify-between border-t pt-3">
//             <span className="font-semibold">Amount Paid</span>
//             <span className="font-bold text-green-600">
//               ₹{paymentData?.amount || 0}
//             </span>
//           </div>

//         </div>

//         {/* Buttons */}
//         <div className="mt-7 space-y-3">

//           <button
//             onClick={() => navigate("/my-orders")}
//             className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
//           >
//             View My Orders
//           </button>

//           <button
//             onClick={() => navigate("/products")}
//             className="w-full border border-gray-300 py-3 rounded-xl hover:bg-gray-50 transition"
//           >
//             Continue Shopping
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default PaymentSuccess;

import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Download, Package, ArrowRight } from "lucide-react";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const paymentData = location.state;

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#faf9f8] px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-zinc-200/90 bg-white p-7 text-center shadow-2xs sm:p-9">
        {/* Success Indicator */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={30} />
        </div>

        <span className="mt-4 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Order Confirmed
        </span>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">
          Payment Successful
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-zinc-500">
          Your payment has been verified and your digital products are ready in
          your download library.
        </p>

        {/* Transaction Details */}
        <div className="mt-6 space-y-3 rounded-xl border border-zinc-200/80 bg-[#faf9f8] p-4 text-left text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500">Payment ID</span>
            <span className="break-all font-mono text-xs font-medium text-zinc-800">
              {paymentData?.paymentId || "N/A"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500">Order ID</span>
            <span className="break-all font-mono text-xs font-medium text-zinc-800">
              {paymentData?.orderId || "N/A"}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-200 pt-3">
            <span className="font-semibold text-[#241b1d]">Amount Paid</span>
            <span className="text-lg font-extrabold tabular-nums text-[#241b1d]">
              ₹{paymentData?.amount || 0}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 space-y-2.5">
          <button
            type="button"
            onClick={() => navigate("/my-downloads")}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#351923]"
          >
            <Download size={16} />
            Go to My Downloads
          </button>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => navigate("/my-orders")}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#e5d9d5] bg-white px-4 py-2.5 text-sm font-medium text-[#241b1d] transition hover:bg-[#f6f3f1]"
            >
              <Package size={15} />
              My Orders
            </button>

            <Link
              to="/products"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#e5d9d5] bg-white px-4 py-2.5 text-sm font-medium text-[#241b1d] transition hover:bg-[#f6f3f1]"
            >
              Browse More
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;