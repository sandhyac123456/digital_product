
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  CheckCircle2,
  Download,
  Package,
  UserRound,
  Store as StoreIcon,
  ArrowRight,
} from "lucide-react";
import api from "../../services/api";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams();

  const paymentData = location.state;
  const [storeName, setStoreName] = useState("Store");
  const [storeLoading, setStoreLoading] = useState(true);

  useEffect(() => {
    const fetchStore = async () => {
      if (!slug) {
        setStoreLoading(false);
        return;
      }

      try {
        const response = await api.get(`/stores/${slug}`);
        setStoreName(response.data.store?.storeName || "Store");
      } catch (error) {
        console.error("Store fetch error:", error);
      } finally {
        setStoreLoading(false);
      }
    };

    fetchStore();
  }, [slug]);

  const storePath = slug ? `/store/${slug}` : "/";

  const accountPath = slug
    ? `/store/${slug}/my-account`
    : "/customer/myaccount";

  const downloadsPath = slug
    ? `/store/${slug}/my-downloads`
    : "/my-downloads";

  const ordersPath = slug
    ? `/store/${slug}/my-orders`
    : "/my-orders";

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

        <p className="mt-2 text-sm text-zinc-500">
          Your payment has been verified successfully.
          Your digital products are ready in your download library.
        </p>

        {/* Store Information */}
        <div className="mt-5 rounded-xl bg-zinc-50 p-4">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-zinc-800">
            <StoreIcon size={17} />
            {storeLoading ? "Loading store..." : storeName}
          </div>

          {slug && (
            <p className="mt-1 text-xs text-zinc-500">
              Purchased from this store
            </p>
          )}
        </div>

        {/* Transaction Details */}
        <div className="mt-6 space-y-3 rounded-xl border border-zinc-200/80 bg-[#faf9f8] p-4 text-left text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500">Payment ID</span>
            <span className="break-all text-right font-mono text-xs">
              {paymentData?.paymentId || "N/A"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500">Order ID</span>
            <span className="break-all text-right font-mono text-xs">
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

        {/* Navigation Actions */}
        <div className="mt-7 space-y-3">
          <button
            type="button"
            onClick={() => navigate(downloadsPath)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#351923]"
          >
            <Download size={17} />
            My Downloads
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate(ordersPath)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#e5d9d5] bg-white px-4 py-2.5 text-sm font-medium text-[#241b1d] transition hover:bg-[#f6f3f1]"
            >
              <Package size={16} />
              My Orders
            </button>

            <button
              type="button"
              onClick={() => navigate(accountPath)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#e5d9d5] bg-white px-4 py-2.5 text-sm font-medium text-[#241b1d] transition hover:bg-[#f6f3f1]"
            >
              <UserRound size={16} />
              My Account
            </button>
          </div>

          <Link
            to={storePath}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
          >
            Continue Shopping
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
