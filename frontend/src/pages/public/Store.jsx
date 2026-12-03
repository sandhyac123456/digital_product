
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  MessageCircle,
  Bell,
  Share2,
  Flag,
  UserRound,
  Image as ImageIcon,
  Check,
  ExternalLink,
  X,
  Send,
  ShoppingCart,
} from "lucide-react";
import useCartStore from "../../stores/cartStore";
import api from "../../services/api";

export default function Store() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.cartItems);
  const setCurrentStore = useCartStore((state) => state.setCurrentStore);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const [showMessageModal, setShowMessageModal] = useState(false);
  const [message, setMessage] = useState("");

  const [copied, setCopied] = useState(false);
  const [highlightNewsletter, setHighlightNewsletter] = useState(false);

  const newsletterRef = useRef(null);

  // ================= FETCH PUBLIC STORE =================
  useEffect(() => {
    const fetchStore = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/stores/${slug}`);

        const fetchedStore = response.data.store;

        setStore(fetchedStore);
        setProducts(response.data.products || []);

        setCurrentStore(fetchedStore._id);
      } catch (err) {
        console.error("Store fetch error:", err);

        setStore(null);
        setProducts([]);

        setError(
          err.response?.data?.message || "Unable to load store."
        );
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchStore();
  }, [slug, setCurrentStore]);

  const storeName = store?.storeName || "Store";

  const storeUrl = store
    ? `${window.location.origin}/store/${store.slug}`
    : "";

  const bannerUrl =
    store?.banner?.url ||
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=90";

  // ================= SHARE STORE =================
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(storeUrl);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (error) {
      console.error("Unable to copy store link", error);
    }
  };

  // ================= MESSAGE MODAL =================
  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    // Backend message functionality baad mein connect karenge
    console.log("Message:", message);

    setShowMessageModal(false);
    setMessage("");
  };

  // ================= GET UPDATES =================
  const handleGetUpdates = () => {
    newsletterRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setHighlightNewsletter(true);

    setTimeout(() => {
      setHighlightNewsletter(false);
    }, 2500);
  };

  // ================= NEWSLETTER =================
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email || !agreed) return;

    setSubscribed(true);
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-sm text-gray-500">Loading store...</p>
      </div>
    );
  }

  // ================= STORE NOT FOUND =================
  if (error || !store) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <ImageIcon className="h-7 w-7 text-gray-400" />
        </div>

        <h2 className="text-xl font-semibold text-gray-800">
          Store not found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "This store is not available."}
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-lg bg-[#4A2530] px-5 py-2.5 text-sm text-white transition hover:bg-[#351923]"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#241b1d]">

      {/* ================= STORE BANNER ================= */}
      <div className="relative h-[180px] w-full overflow-hidden sm:h-[240px] md:h-[320px] lg:h-[360px]">
        <img
          src={bannerUrl}
          alt="Store banner"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#241b1d]/15" />
      </div>

      {/* ================= STORE CONTENT ================= */}
      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* STORE PROFILE */}
        <section className="relative border-b border-[#e8e2df] pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            {/* Profile and name */}
            <div className="relative z-10 -mt-12 flex items-end gap-4 sm:-mt-16">

              {/* Store Logo */}
              <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[5px] border-[#faf9f8] bg-[#f5efed] shadow-sm sm:h-[130px] sm:w-[130px]">
                {store.logo?.url ? (
                  <img
                    src={store.logo.url}
                    alt={`${storeName} logo`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound
                    className="h-14 w-14 text-[#4A2530] sm:h-20 sm:w-20"
                    strokeWidth={1.5}
                  />
                )}
              </div>

              {/* Store Name */}
              <div className="min-w-0 pb-2">
                <h1 className="break-words text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl md:text-4xl">
                  {storeName}
                </h1>

                {store.description && (
                  <p className="mt-1 max-w-xl text-sm text-zinc-500">
                    {store.description}
                  </p>
                )}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-2.5 sm:pb-2">

              {/* MESSAGE BUTTON */}
              <button
                onClick={() => setShowMessageModal(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923]"
              >
                <MessageCircle size={16} />
                Message
              </button>

              {/* CUSTOMER ACCOUNT */}
              <button
                onClick={() => navigate(`/store/${slug}/my-account`)}
                title="My Account"
                aria-label="My Account"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#e5d9d5] px-3 py-2.5 text-sm font-medium transition hover:bg-[#f6f3f1] sm:px-4"
              >
                <UserRound size={18} />
                <span className="hidden sm:inline">My Account</span>
              </button>

              {/* CART BUTTON */}
              <button
                onClick={() => navigate(`/store/${slug}/cart`)}
                title="View cart"
                aria-label={`View cart, ${cartCount} items`}
                className="relative inline-flex items-center justify-center gap-2 rounded-lg border border-[#e5d9d5] px-4 py-2.5 text-sm font-medium transition hover:bg-[#f6f3f1]"
              >
                <ShoppingCart size={18} />

                <span className="hidden sm:inline">Cart</span>

                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* GET UPDATES */}
              <button
                onClick={handleGetUpdates}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5d9d5] bg-white px-5 py-2.5 text-sm font-medium text-[#241b1d] transition hover:border-[#c7aab0] hover:bg-[#f6f3f1]"
              >
                <Bell size={16} className="text-[#4A2530]" />
                <span className="hidden sm:inline">Get updates</span>
              </button>
            </div>
          </div>
        </section>

        {/* ================= PRODUCT COUNT ================= */}
        <section className="border-b border-[#e8e2df] py-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8b626b]">
                Products
              </p>

              <p className="mt-1 text-lg font-bold text-[#241b1d]">
                {products.length}
              </p>
            </div>

            <div className="flex items-center gap-3 text-zinc-500">

              <button
                onClick={handleShare}
                title="Share store"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5d9d5] bg-white transition hover:border-[#c7aab0] hover:text-[#4A2530]"
              >
                <Share2 size={17} />
              </button>

              <button
                title="Report store"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5d9d5] bg-white transition hover:border-[#c7aab0] hover:text-[#4A2530]"
              >
                <Flag size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}
        <section className="min-h-[300px] py-10 sm:py-12">

          {products.length === 0 ? (
            <div className="flex min-h-[280px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9c8c4] bg-white px-5 text-center sm:min-h-[350px]">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5efed]">
                <ImageIcon className="h-6 w-6 text-[#4A2530]" />
              </div>

              <h2 className="text-base font-bold text-[#241b1d]">
                This store has no products yet.
              </h2>

              <p className="mt-2 max-w-sm text-sm text-zinc-500">
                New products will appear here once they are added to this store.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {products.map((product) => {
                const productImage =
                  product.images?.[0]?.url ||
                  product.coverImage ||
                  product.image ||
                  "";

                return (
                  <button
                    type="button"
                    key={product._id}
                    onClick={() =>
                      navigate(`/store/${slug}/products/${product.slug}`)
                    }
                    className="w-full cursor-pointer overflow-hidden rounded-2xl border border-zinc-200/90 bg-white text-left transition hover:-translate-y-0.5 hover:border-[#c7aab0] hover:shadow-md"
                  >
                    <div className="flex h-56 w-full items-center justify-center overflow-hidden bg-[#f6f3f1]">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt={product.images?.[0]?.alt || product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="h-10 w-10 text-zinc-400" />
                      )}
                    </div>

                    <div className="p-4">

                      <h3 className="line-clamp-1 text-lg font-semibold text-[#241b1d]">
                        {product.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm text-zinc-500">
                        {product.description}
                      </p>

                      {product.category?.name && (
                        <p className="mt-3 text-xs text-zinc-400">
                          {product.category.name}
                        </p>
                      )}

                      <p className="mt-3 font-bold text-[#4A2530]">
                        ₹{product.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* ================= NEWSLETTER ================= */}
        <section
          ref={newsletterRef}
          className="border-t border-[#e8e2df] py-12 sm:py-16"
        >
          <div
            className={`mx-auto max-w-[600px] rounded-2xl border bg-white p-6 transition-all duration-700 sm:p-8 ${
              highlightNewsletter
                ? "border-[#4A2530] shadow-md ring-2 ring-[#4A2530]/20"
                : "border-zinc-200/90"
            }`}
          >
            <h2 className="text-xl font-bold text-[#241b1d] sm:text-2xl">
              Get updates from {storeName}
            </h2>

            <p className="mt-2 text-sm text-zinc-500 sm:text-base">
              New products and launches, straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700">
                <Check size={20} />

                <p className="text-sm font-medium">
                  Thank you for subscribing!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 py-3 text-sm outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
                  />

                  <button
                    type="submit"
                    disabled={!agreed}
                    className="rounded-xl bg-[#4A2530] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Subscribe
                  </button>
                </div>

                {/* Consent checkbox */}
                <label className="mt-4 flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 accent-[#4A2530]"
                  />

                  <span className="text-xs leading-relaxed text-zinc-500 sm:text-sm">
                    I agree to share my email with {storeName} and receive
                    marketing emails. I can unsubscribe anytime. Buying a
                    product does not subscribe me.
                  </span>
                </label>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="mt-5 bg-[#4A2530] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold">
                {storeName}
              </h3>

              <p className="mt-2 text-sm text-white/70">
                © 2026 {storeName}
              </p>
            </div>

            {/* Digital Store Branding */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/80 transition hover:text-white"
            >
              <span className="text-sm">Powered by</span>

              <span className="text-2xl font-bold tracking-tight">
                Digital Store
              </span>

              <ExternalLink size={14} />
            </a>
          </div>

          {/* Footer links */}
          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/70">

              <a href="#" className="transition hover:text-white">
                Discover
              </a>

              <a href="#" className="transition hover:text-white">
                Take a break
              </a>

              <a href="#" className="transition hover:text-white">
                Help
              </a>

              <a href="#" className="transition hover:text-white">
                Terms
              </a>

              <a href="#" className="transition hover:text-white">
                Privacy
              </a>

              <a href="#" className="transition hover:text-white">
                Privacy settings
              </a>
            </div>

            <a
              href="/seller/dashboard"
              className="text-xs font-semibold underline underline-offset-4 transition hover:text-white/80"
            >
              Create your own store ↗
            </a>
          </div>
        </div>
      </footer>

      {/* ================= MESSAGE MODAL ================= */}
      {showMessageModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
          onClick={() => setShowMessageModal(false)}
        >
          <div
            className="w-full max-w-[450px] rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#241b1d]">
                  Message {storeName}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                  Ask about this store. You'll get an email when they reply.
                </p>
              </div>

              <button
                onClick={() => setShowMessageModal(false)}
                className="rounded-full p-1.5 transition hover:bg-[#f6f3f1]"
                aria-label="Close modal"
              >
                <X size={20} className="text-zinc-500" />
              </button>
            </div>

            {/* Message Form */}
            <form onSubmit={handleSendMessage} className="mt-6">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question..."
                rows={6}
                required
                className="w-full resize-none rounded-xl border border-zinc-200 bg-[#faf9f8] p-4 text-sm text-[#241b1d] outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              />

              {/* Info */}
              <div className="mt-4 flex items-start gap-2 text-zinc-500">
                <span className="mt-0.5 text-[#8b626b]">ⓘ</span>

                <p className="text-xs leading-relaxed">
                  New conversations are limited to prevent spam. Replies never
                  expire.
                </p>
              </div>

              {/* Send button */}
              <button
                type="submit"
                disabled={!message.trim()}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] py-3.5 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send message
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= COPY TOAST ================= */}
      {copied && (
        <div className="fixed bottom-5 left-1/2 z-[9999] flex -translate-x-1/2 items-center gap-3 rounded-xl border border-[#4A2530]/20 bg-[#241b1d] px-5 py-3.5 text-white shadow-2xl">
          <Check size={18} className="text-[#e5d9d5]" />

          <span className="text-sm font-medium">
            Store link copied
          </span>
        </div>
      )}
    </div>
  );
}
