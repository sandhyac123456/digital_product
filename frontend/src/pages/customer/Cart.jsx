
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import useCartStore from "../../stores/cartStore";
import useAuthStore from "../../stores/authStore";

import { getStoreBySlug } from "../../services/storeService";

function Cart() {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [storeLoading, setStoreLoading] = useState(!!slug);
  const [storeError, setStoreError] = useState("");

  // Cart store
  const cartItems = useCartStore((state) => state.cartItems);

  const setCurrentStore = useCartStore(
    (state) => state.setCurrentStore
  );

  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );

  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  // Authentication
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const authLoading = useAuthStore(
    (state) => state.loading
  );

  // Fetch store and activate its cart
  useEffect(() => {
    const fetchStore = async () => {
      try {
        setStoreLoading(true);
        setStoreError("");

        const response = await getStoreBySlug(slug);

        const fetchedStore = response.store;

        if (!fetchedStore?._id) {
          throw new Error("Store not found");
        }

        setCurrentStore(fetchedStore._id);
      } catch (error) {
        console.error("Store fetch error:", error);
        setStoreError("Unable to load this store.");
      } finally {
        setStoreLoading(false);
      }
    };

    if (slug) {
      fetchStore();
    } else {
      // Support existing global cart route
      setStoreLoading(false);
    }
  }, [slug, setCurrentStore]);

  // Total items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Loading state
  if (storeLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <p className="text-sm text-zinc-500">
          Loading cart...
        </p>
      </div>
    );
  }

  // Store error
  if (storeError) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <p className="text-red-600">{storeError}</p>

        <button
          onClick={() => navigate("/")}
          className="rounded-xl bg-zinc-950 px-5 py-2.5 text-sm text-white"
        >
          Go Home
        </button>
      </div>
    );
  }

  // Store-specific or global navigation
  const storeHomePath = slug ? `/store/${slug}` : "/products";
  const checkoutPath = slug
    ? `/store/${slug}/checkout`
    : "/checkout";

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAFAFA] px-4 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700">
          <ShoppingBag size={28} />
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          Your cart is empty
        </h1>

        <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
          You haven&apos;t added any digital products to your cart yet.
          Browse the catalog to find resources and templates.
        </p>

        <Link
          to={storeHomePath}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          Explore Products
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

        {/* Header */}
        <div className="mb-8">
          <Link
            to={storeHomePath}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
                Shopping Cart
              </h1>

              <p className="mt-1 text-sm text-zinc-500">
                Review your digital items before proceeding to checkout.
              </p>
            </div>

            <span className="text-sm font-medium text-zinc-600">
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-8">
            {cartItems.map((item) => {
              const categoryName =
                typeof item.category === "object"
                  ? item.category?.name
                  : item.category;

              const productImage =
                item.image ||
                item.images?.[0]?.url ||
                item.images?.[0] ||
                "https://placehold.co/600x400?text=Digital+Product";

              const itemTitle =
                item.name || item.title || "Digital Product";

              return (
                <div
                  key={item._id}
                  className="flex flex-col gap-4 rounded-2xl border border-zinc-200/90 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  {/* Thumbnail */}
                  <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-zinc-100 sm:aspect-square sm:h-28 sm:w-28">
                    <img
                      src={productImage}
                      alt={itemTitle}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="min-w-0 flex-1">
                    {categoryName && (
                      <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                        {categoryName}
                      </span>
                    )}

                    <h2 className="mt-1.5 truncate text-base font-semibold text-zinc-950 sm:text-lg">
                      {itemTitle}
                    </h2>

                    <p className="mt-1 text-xs text-zinc-500">
                      ₹{item.price} each · Instant digital access
                    </p>

                    {/* Quantity and Remove */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50/60">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item._id)}
                          disabled={item.quantity <= 1}
                          className="flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="min-w-8 text-center text-sm font-semibold tabular-nums text-zinc-950">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item._id)}
                          className="flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:text-zinc-950"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item._id)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Line Total */}
                  <div className="flex items-center justify-between border-t border-zinc-100 pt-3 sm:block sm:border-t-0 sm:pt-0 sm:text-right">
                    <span className="text-xs text-zinc-400 sm:hidden">
                      Subtotal
                    </span>

                    <p className="text-base font-bold tabular-nums text-zinc-950 sm:text-lg">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-zinc-950">
                Order Summary
              </h2>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Items ({totalItems})</span>
                  <span className="tabular-nums">
                    ₹{totalPrice}
                  </span>
                </div>

                <div className="flex justify-between text-zinc-600">
                  <span>Delivery</span>
                  <span className="font-medium text-emerald-700">
                    Instant
                  </span>
                </div>

                <div className="flex justify-between text-zinc-600">
                  <span>Discount</span>
                  <span className="tabular-nums">₹0</span>
                </div>

                <div className="border-t border-zinc-200 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-bold text-zinc-950">
                      Total
                    </span>

                    <span className="text-xl font-extrabold tabular-nums text-zinc-950">
                      ₹{totalPrice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                onClick={() => {
                  if (authLoading) return;

                  if (!isAuthenticated) {
                    navigate("/login", {
                      state: {
                        from: checkoutPath,
                      },
                    });
                    return;
                  }

                  navigate(checkoutPath);
                }}
                disabled={authLoading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-500">
                <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
                <span>
                  Encrypted checkout · Verified payment
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;
