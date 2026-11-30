
// import { useState } from "react";
// import useCartStore from "../../stores/cartStore";
// import orderService from "../../services/orderService";
// import paymentService from "../../services/paymentService";
// import { useNavigate } from "react-router-dom";

// const Checkout = () => {
// const loadRazorpay = () => {
//   return new Promise((resolve) => {
//     const script = document.createElement("script");

//     script.src = "https://checkout.razorpay.com/v1/checkout.js";

//     script.onload = () => resolve(true);
//     script.onerror = () => resolve(false);

//     document.body.appendChild(script);
//   });
// };
// const navigate = useNavigate();
//   const cartItems = useCartStore((state) => state.cartItems);
//   const getTotalPrice = useCartStore((state) => state.getTotalPrice);
// const clearCart = useCartStore((state) => state.clearCart);

//   const totalPrice = getTotalPrice();

//   const [loading, setLoading] = useState(false);
// const [paymentVerifying, setPaymentVerifying] = useState(false);
//   const [customerDetails, setCustomerDetails] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setCustomerDetails((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Prevent multiple requests
//     if (loading) return;

//     if (cartItems.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }

//     if (!customerDetails.fullName.trim()) {
//       alert("Please enter your full name.");
//       return;
//     }

//     if (!customerDetails.email.trim()) {
//       alert("Please enter your email.");
//       return;
//     }

//     if (!/^[6-9]\d{9}$/.test(customerDetails.phone)) {
//       alert("Please enter a valid 10-digit mobile number.");
//       return;
//     }

//    try {
//   setLoading(true);

//   // 1. Create MongoDB Order
//   const orderData = {
//     items: cartItems.map((item) => ({
//       product: item._id,
//       quantity: item.quantity,
//     })),
//   };

//   const orderResponse = await orderService.createOrder(orderData);

//   const mongoOrderId = orderResponse.order._id;

//   console.log("MongoDB Order:", orderResponse);

//   // 2. Create Razorpay Order
//   const paymentResponse =
//     await paymentService.createPaymentOrder(mongoOrderId);

//   const paymentData = paymentResponse.data;

//   console.log("Payment Order:", paymentData);

//   // 3. Load Razorpay Script
//   const isLoaded = await loadRazorpay();

//   if (!isLoaded) {
//     alert("Razorpay failed to load. Please try again.");
//     return;
//   }

//   // 4. Razorpay Checkout Options
//   const options = {
//     key: paymentData.key,
//     amount: paymentData.amount,
//     currency: paymentData.currency,
//     name: "Digital Product Store",
//     description: "Purchase Digital Products",
//     order_id: paymentData.razorpayOrderId,

//     prefill: {
//       name: customerDetails.fullName,
//       email: customerDetails.email,
//       contact: customerDetails.phone,
//     },

//     handler: async function (response) {
//   try {
//     setPaymentVerifying(true);

//     const verificationResponse =
//       await paymentService.verifyPayment({
//         razorpay_order_id: response.razorpay_order_id,
//         razorpay_payment_id: response.razorpay_payment_id,
//         razorpay_signature: response.razorpay_signature,
//       });

//     console.log("Payment Verification:", verificationResponse);

//     clearCart();

//     navigate("/payment-success", {
//       state: {
//         paymentId: response.razorpay_payment_id,
//         orderId: mongoOrderId,
//         amount: totalPrice,
//       },
//     });
//   } catch (error) {
//     console.error("Verification Error:", error);

//     setPaymentVerifying(false);

//     alert(
//       "Payment received but verification failed. Please contact support."
//     );
//   }
// },
//     modal: {
//       ondismiss: function () {
//         console.log("Razorpay popup closed");
//       },
//     },

//     theme: {
//       color: "#000000",
//     },
//   };

//   // 6. Open Payment Popup
//   const razorpay = new window.Razorpay(options);

//   razorpay.open();

// } catch (error) {
//   console.error("Checkout Error:", error);

//   if (error.response?.status === 401) {
//     alert("Please login first to purchase products.");
//   } else {
//     alert(
//       error.response?.data?.message || "Failed to process checkout!"
//     );
//   }
// } finally {
//   setLoading(false);
// }
//   };

//   return (
// <>
//     {paymentVerifying && (
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 px-5">
//     <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl border border-gray-100">

//       <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
//         <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-green-600"></div>
//       </div>

//       <h2 className="mt-6 text-2xl font-bold text-gray-900">
//         Payment Successful!
//       </h2>

//       <p className="mt-3 text-gray-600">
//         We're verifying your payment and preparing your digital products.
//       </p>

//       <p className="mt-4 text-sm text-gray-400">
//         Please don't close or refresh this page.
//       </p>

//     </div>
//   </div>
// )}
//     <div className="min-h-screen bg-gray-50 px-4 py-10 md:px-6">
//       <div className="max-w-5xl mx-auto">

//         <h1 className="text-3xl font-bold text-gray-900 mb-8">
//           Checkout
//         </h1>

//         {cartItems.length === 0 ? (
//           <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
//             <h2 className="text-xl font-semibold mb-3">
//               Your cart is empty
//             </h2>

//             <p className="text-gray-500">
//               Please add products before proceeding to checkout.
//             </p>
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit}>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//               {/* Customer Details */}
//               <div className="bg-white p-6 rounded-2xl shadow-sm">
//                 <h2 className="text-xl font-semibold mb-6">
//                   Customer Details
//                 </h2>

//                 <div className="space-y-5">

//                   {/* Full Name */}
//                   <div>
//                     <label className="block text-sm font-medium mb-2">
//                       Full Name
//                     </label>

//                     <input
//                       type="text"
//                       name="fullName"
//                       value={customerDetails.fullName}
//                       onChange={handleChange}
//                       placeholder="Enter your full name"
//                       className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
//                       required
//                     />
//                   </div>

//                   {/* Email */}
//                   <div>
//                     <label className="block text-sm font-medium mb-2">
//                       Email Address
//                     </label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={customerDetails.email}
//                       onChange={handleChange}
//                       placeholder="Enter your email"
//                       className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
//                       required
//                     />
//                   </div>

//                   {/* Phone */}
//                   <div>
//                     <label className="block text-sm font-medium mb-2">
//                       Phone Number
//                     </label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={customerDetails.phone}
//                       onChange={handleChange}
//                       placeholder="Enter 10-digit mobile number"
//                       maxLength={10}
//                       className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
//                       required
//                     />
//                   </div>

//                 </div>
//               </div>

//               {/* Order Summary */}
//               <div className="bg-white p-6 rounded-2xl shadow-sm">
//                 <h2 className="text-xl font-semibold mb-5">
//                   Order Summary
//                 </h2>

//                 <div className="space-y-4">
//                   {cartItems.map((item) => (
//                     <div
//                       key={item._id}
//                       className="flex justify-between items-start border-b pb-4"
//                     >
//                       <div>
//                         <h3 className="font-medium text-gray-900">
//                           {item.title}
//                         </h3>

//                         <p className="text-gray-500 text-sm mt-1">
//                           Quantity: {item.quantity}
//                         </p>

//                         <p className="text-gray-500 text-sm">
//                           ₹{item.price} × {item.quantity}
//                         </p>
//                       </div>

//                       <p className="font-semibold">
//                         ₹{item.price * item.quantity}
//                       </p>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Total */}
//                 <div className="border-t mt-5 pt-5">
//                   <div className="flex justify-between text-lg font-bold">
//                     <span>Total Amount</span>
//                     <span>₹{totalPrice}</span>
//                   </div>
//                 </div>

//                 {/* Payment Button */}
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-black text-white py-3 rounded-xl mt-6 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {loading
//                     ? "Processing..."
//                     : `Proceed to Payment — ₹${totalPrice}`}
//                 </button>

//                 <p className="text-center text-sm text-gray-500 mt-4">
//                   Your digital products will be available after successful payment.
//                 </p>
//               </div>

//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//     </>
//   );
// };

// export default Checkout;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, ShieldCheck, Loader2 } from "lucide-react";
import useCartStore from "../../stores/cartStore";
import orderService from "../../services/orderService";
import paymentService from "../../services/paymentService";

const Checkout = () => {
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.cartItems);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalPrice = getTotalPrice();

  const [loading, setLoading] = useState(false);
  const [paymentVerifying, setPaymentVerifying] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomerDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple requests
    if (loading) return;

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!customerDetails.fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!customerDetails.email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customerDetails.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setLoading(true);

      // 1. Create MongoDB Order
      const orderData = {
        items: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
      };

      const orderResponse = await orderService.createOrder(orderData);

      const mongoOrderId = orderResponse.order._id;

      console.log("MongoDB Order:", orderResponse);

      // 2. Create Razorpay Order
      const paymentResponse =
        await paymentService.createPaymentOrder(mongoOrderId);

      const paymentData = paymentResponse.data;

      console.log("Payment Order:", paymentData);

      // 3. Load Razorpay Script
      const isLoaded = await loadRazorpay();

      if (!isLoaded) {
        alert("Razorpay failed to load. Please try again.");
        return;
      }

      // 4. Razorpay Checkout Options
      const options = {
        key: paymentData.key,
        amount: paymentData.amount,
        currency: paymentData.currency,
        name: "Digital Product Store",
        description: "Purchase Digital Products",
        order_id: paymentData.razorpayOrderId,

        prefill: {
          name: customerDetails.fullName,
          email: customerDetails.email,
          contact: customerDetails.phone,
        },

        handler: async function (response) {
          try {
            setPaymentVerifying(true);

            const verificationResponse =
              await paymentService.verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });

            console.log("Payment Verification:", verificationResponse);

            clearCart();

            navigate("/payment-success", {
              state: {
                paymentId: response.razorpay_payment_id,
                orderId: mongoOrderId,
                amount: totalPrice,
              },
            });
          } catch (error) {
            console.error("Verification Error:", error);

            setPaymentVerifying(false);

            alert(
              "Payment received but verification failed. Please contact support."
            );
          }
        },
        modal: {
          ondismiss: function () {
            console.log("Razorpay popup closed");
          },
        },

        theme: {
          color: "#09090b",
        },
      };

      // 6. Open Payment Popup
      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error("Checkout Error:", error);

      if (error.response?.status === 401) {
        alert("Please login first to purchase products.");
      } else {
        alert(
          error.response?.data?.message || "Failed to process checkout!"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {paymentVerifying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <Loader2 size={26} className="animate-spin" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-zinc-950">
              Verifying Payment
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Confirming your payment with Razorpay and provisioning access to
              your digital products.
            </p>

            <p className="mt-4 text-xs font-medium text-zinc-400">
              Do not close or refresh this window.
            </p>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>

          <div className="mt-4 mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
              Checkout
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Enter your details to complete your purchase securely.
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center">
              <h2 className="text-lg font-semibold text-zinc-900">
                Your cart is empty
              </h2>
              <p className="mt-1.5 text-sm text-zinc-500">
                Add digital products to your cart before proceeding to checkout.
              </p>
              <Link
                to="/products"
                className="mt-5 inline-flex rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Customer Details Form */}
                <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 lg:col-span-7">
                  <h2 className="text-lg font-bold text-zinc-950">
                    Billing &amp; Delivery Details
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Used for payment receipt and order confirmation.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={customerDetails.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                        required
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={customerDetails.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                        required
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={customerDetails.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 lg:col-span-5">
                  <h2 className="text-lg font-bold text-zinc-950">
                    Order Summary
                  </h2>

                  <div className="mt-5 divide-y divide-zinc-100">
                    {cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-start justify-between gap-4 py-3.5 first:pt-0"
                      >
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-zinc-900">
                            {item.title || item.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-zinc-500">
                            ₹{item.price} × {item.quantity}
                          </p>
                        </div>

                        <p className="shrink-0 text-sm font-bold tabular-nums text-zinc-950">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 border-t border-zinc-200 pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-semibold text-zinc-700">
                        Total Amount
                      </span>
                      <span className="text-2xl font-extrabold tabular-nums text-zinc-950">
                        ₹{totalPrice}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock size={15} />
                        Pay ₹{totalPrice} with Razorpay
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-500">
                    <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
                    <span>Instant download access after verified payment</span>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default Checkout;