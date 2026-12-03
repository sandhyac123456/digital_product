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

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  // Message modal states
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [message, setMessage] = useState("");

  // Store link copied toast
  const [copied, setCopied] = useState(false);

  // Newsletter highlight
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
        setError(err.response?.data?.message || "Unable to load store.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchStore();
  }, [slug, setCurrentStore]);

  const storeName = store?.storeName || "Store";
  const storeUrl = store ? `${window.location.origin}/store/${store.slug}` : "";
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-gray-500 text-sm">Loading store...</p>
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <ImageIcon className="w-7 h-7 text-gray-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Store not found</h2>
        <p className="text-gray-500 text-sm mt-2">
          {error || "This store is not available."}
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-5 px-5 py-2.5 rounded-lg bg-[#743b51] text-white text-sm"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ================= STORE BANNER ================= */}
      <div className="relative w-full h-[180px] sm:h-[240px] md:h-[320px] lg:h-[380px] overflow-hidden">
        <img
          src={bannerUrl}
          alt="Store banner"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/5" />
      </div>

      {/* ================= STORE CONTENT ================= */}
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* STORE PROFILE */}
        <section className="relative border-b border-gray-200 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            {/* Profile and name */}
            <div className="flex items-end gap-4 -mt-12 sm:-mt-16 relative z-10">
              {/* Profile image */}
              <div className="w-[100px] h-[100px] sm:w-[130px] sm:h-[130px] rounded-full border-[5px] border-white bg-gray-200 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                {store.logo?.url ? (
                  <img
                    src={store.logo.url}
                    alt={`${storeName} logo`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserRound
                    className="w-14 h-14 sm:w-20 sm:h-20 text-gray-400"
                    strokeWidth={1.5}
                  />
                )}
              </div>

              {/* Store name */}
              <div className="pb-2 min-w-0">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight break-words">
                  {storeName}
                </h1>
                {store.description && (
                  <p className="text-sm text-gray-500 mt-1 max-w-xl">
                    {store.description}
                  </p>
                )}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-2 sm:pb-2">
              {/* MESSAGE BUTTON */}
              <button
                onClick={() => setShowMessageModal(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#743b51] hover:bg-[#613044] text-white text-sm font-medium transition"
              >
                <MessageCircle size={16} />
                Message
              </button>

              {/* CUSTOMER ACCOUNT BUTTON */}
              <button
                onClick={() => navigate(`/store/${slug}/my-account`)}
                title="My Account"
                aria-label="My Account"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 text-sm font-medium transition hover:bg-gray-50"
              >
                <UserRound size={18} />
                <span className="hidden sm:inline">My Account</span>
              </button>

              {/* CART BUTTON */}

              <button
                onClick={() => navigate(`/store/${slug}/cart`)}
                title="View cart"
                aria-label={`View cart, ${cartCount} items`}
                className="relative inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 text-sm font-medium transition"
              >
                <ShoppingCart size={18} />

                <span className="hidden sm:inline">Cart</span>

                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* GET UPDATES BUTTON */}
              <button
                onClick={handleGetUpdates}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 text-sm font-medium transition"
              >
                <Bell size={16} />
                <span className="hidden sm:inline">Get updates</span>
              </button>
            </div>
          </div>
        </section>

        {/* ================= PRODUCT COUNT ================= */}
        <section className="py-5 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Products</p>

              <p className="text-lg font-semibold mt-1">{products.length}</p>
            </div>

            <div className="flex items-center gap-5 text-gray-500">
              <button
                onClick={handleShare}
                title="Share store"
                className="hover:text-gray-900 transition"
              >
                <Share2 size={18} />
              </button>

              <button
                title="Report store"
                className="hover:text-gray-900 transition"
              >
                <Flag size={17} />
              </button>
            </div>
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}
        <section className="py-10 sm:py-12 min-h-[300px]">
          {products.length === 0 ? (
            <div className="w-full min-h-[280px] sm:min-h-[350px] border border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-center px-5">
              <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>

              <h2 className="text-gray-700 font-medium text-base">
                This store has no products yet.
              </h2>

              <p className="text-sm text-gray-400 mt-2 max-w-sm">
                New products will appear here once they are added to this store.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((product) => {
                const productImage = product.images?.[0]?.url;

                return (
                  <button
                    type="button"
                    key={product._id}
                    onClick={() =>
                      navigate(`/store/${slug}/products/${product.slug}`)
                    }
                    className="text-left border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition cursor-pointer w-full"
                  >
                    <div className="w-full h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt={product.images?.[0]?.alt || product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-10 h-10 text-gray-400" />
                      )}
                    </div>

                    <div className="p-4">
                      <h3 className="font-semibold text-lg line-clamp-1">
                        {product.name}
                      </h3>

                      <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                        {product.description}
                      </p>

                      {product.category?.name && (
                        <p className="text-xs text-gray-400 mt-3">
                          {product.category.name}
                        </p>
                      )}

                      <p className="font-semibold mt-3">₹{product.price}</p>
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
          className="border-t border-gray-200 py-12 sm:py-16"
        >
          <div className="max-w-[600px] mx-auto px-2">
            <h2 className="text-xl sm:text-2xl font-semibold">
              Get updates from {storeName}
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              New products and launches, straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-6 flex items-center gap-3 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700">
                <Check size={20} />

                <p className="text-sm font-medium">
                  Thank you for subscribing!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`flex-1 min-w-0 px-4 py-3 border rounded-lg outline-none transition-all duration-700 ${
                      highlightNewsletter
                        ? "border-[#743b51] ring-2 ring-[#743b51]/30 shadow-md bg-[#fdf4f8]"
                        : "border-gray-300 focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
                    }`}
                  />

                  <button
                    type="submit"
                    disabled={!agreed}
                    className="px-6 py-3 rounded-lg bg-gray-100 border border-gray-300 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition"
                  >
                    Subscribe
                  </button>
                </div>

                {/* Consent checkbox */}
                <label className="flex items-start gap-2 mt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 accent-gray-800"
                  />

                  <span className="text-xs sm:text-sm text-gray-500 leading-relaxed">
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
      <footer className="bg-[#111111] text-white mt-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="font-semibold text-lg">{storeName}</h3>

              <p className="text-gray-400 text-sm mt-2">© 2026 {storeName}</p>
            </div>

            {/* Getvik branding */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition"
            >
              <span className="text-sm">Powered by</span>
              <span className="text-2xl font-bold tracking-tight">
                Digital Store
              </span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Footer links */}
          <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-400">
              <a href="#" className="hover:text-white transition">
                Discover
              </a>

              <a href="#" className="hover:text-white transition">
                Take a break
              </a>

              <a href="#" className="hover:text-white transition">
                Help
              </a>

              <a href="#" className="hover:text-white transition">
                Terms
              </a>

              <a href="#" className="hover:text-white transition">
                Privacy
              </a>

              <a href="#" className="hover:text-white transition">
                Privacy settings
              </a>
            </div>

            <a
              href="/seller/dashboard"
              className="text-xs font-medium underline underline-offset-4 hover:text-gray-300 transition"
            >
              Create your own store ↗
            </a>
          </div>
        </div>
      </footer>

      {/* ================= MESSAGE MODAL ================= */}
      {showMessageModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowMessageModal(false)}
        >
          <div
            className="bg-white w-full max-w-[450px] rounded-3xl shadow-2xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Message {storeName}</h2>

                <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                  Ask about this store. You'll get an email when they reply.
                </p>
              </div>

              <button
                onClick={() => setShowMessageModal(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 transition"
                aria-label="Close modal"
              >
                <X size={20} className="text-gray-500" />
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
                className="w-full resize-none border border-gray-300 rounded-xl p-4 text-sm outline-none focus:border-[#743b51] focus:ring-2 focus:ring-[#743b51]/10 transition"
              />

              {/* Info */}
              <div className="flex items-start gap-2 mt-4 text-gray-500">
                <span className="text-gray-400 mt-0.5">ⓘ</span>

                <p className="text-xs leading-relaxed">
                  New conversations are limited to prevent spam. Replies never
                  expire.
                </p>
              </div>

              {/* Send button */}
              <button
                type="submit"
                disabled={!message.trim()}
                className="w-full mt-6 flex items-center justify-center gap-2 rounded-xl py-3.5 bg-[#743b51] hover:bg-[#613044] text-white font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed transition"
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
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[9999] bg-[#111111] text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-gray-700">
          <Check size={18} />

          <span className="text-sm font-medium">Store link copied</span>
        </div>
      )}
    </div>
  );
}
