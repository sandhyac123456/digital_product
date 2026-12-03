
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Lock, ShieldCheck, Loader2 } from "lucide-react";

import useCartStore from "../../stores/cartStore";
import orderService from "../../services/orderService";
import paymentService from "../../services/paymentService";
import useAuthStore from "../../stores/authStore";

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

  const { slug } = useParams();
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.cartItems);
  const authLoading = useAuthStore((state) => state.loading);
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

  const cartPath = slug ? `/store/${slug}/cart` : "/cart";
  const productsPath = slug ? `/store/${slug}` : "/products";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomerDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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

            navigate(
              slug
                ? `/store/${slug}/payment-success`
                : "/payment-success",
              {
                replace: true,
                state: {
                  paymentId: response.razorpay_payment_id,
                  orderId: mongoOrderId,
                  amount: totalPrice,
                },
              }
            );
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
          color: "#4A2530",
        },
      };

      // 5. Open Payment Popup
      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error("Checkout Error:", error);

      if (error.response?.status === 401) {
        alert("Please login first to purchase products.");
      } else {
        alert(
          error.response?.data?.message ||
            "Failed to process checkout!"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Authentication Loading
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f8]">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={32}
            className="animate-spin text-[#4A2530]"
          />
          <p className="text-sm text-zinc-600">
            Verifying your account...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Payment Verification Overlay */}
      {paymentVerifying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f5efed] text-[#4A2530]">
              <Loader2 size={26} className="animate-spin" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#241b1d]">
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

      <div className="min-h-screen bg-[#faf9f8]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <Link
            to={cartPath}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-[#4A2530]"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>

          <div className="mt-4 mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-[#241b1d]">
              Checkout
            </h1>

            <p className="mt-1 text-sm text-zinc-500">
              Enter your details to complete your purchase securely.
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-10 text-center">
              <h2 className="text-lg font-semibold text-[#241b1d]">
                Your cart is empty
              </h2>

              <p className="mt-1.5 text-sm text-zinc-500">
                Add digital products to your cart before proceeding to checkout.
              </p>

              <Link
                to={productsPath}
                className="mt-5 inline-flex rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Customer Details */}
                <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 lg:col-span-7">
                  <h2 className="text-lg font-bold text-[#241b1d]">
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
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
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
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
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
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 lg:col-span-5">
                  <h2 className="text-lg font-bold text-[#241b1d]">
                    Order Summary
                  </h2>

                  <div className="mt-5 divide-y divide-zinc-100">
                    {cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-start justify-between gap-4 py-3.5 first:pt-0"
                      >
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-[#241b1d]">
                            {item.title || item.name}
                          </h3>

                          <p className="mt-0.5 text-xs text-zinc-500">
                            ₹{item.price} × {item.quantity}
                          </p>
                        </div>

                        <p className="shrink-0 text-sm font-bold tabular-nums text-[#241b1d]">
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

                      <span className="text-2xl font-extrabold tabular-nums text-[#241b1d]">
                        ₹{totalPrice}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || paymentVerifying}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-50"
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
                    <ShieldCheck
                      size={15}
                      className="shrink-0 text-emerald-600"
                    />

                    <span>
                      Instant download access after verified payment
                    </span>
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
