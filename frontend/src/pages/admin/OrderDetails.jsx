import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  getAdminOrderById,
  updateAdminOrderStatus,
} from "../../services/adminOrderService";

const formatCurrency = (amount, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount || 0);

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const getStatusStyle = (status) => {
  const styles = {
    pending: "bg-amber-50 text-amber-700",
    paid: "bg-emerald-50 text-emerald-700",
    completed: "bg-emerald-50 text-emerald-700",
    failed: "bg-red-50 text-red-700",
    cancelled: "bg-red-50 text-red-700",
    refunded: "bg-[#f5efed] text-[#4A2530]",
  };
  return styles[status?.toLowerCase()] || "bg-zinc-100 text-zinc-600";
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold capitalize ${getStatusStyle(
      status
    )}`}
  >
    {status || "Unknown"}
  </span>
);

const OrderDetails = () => {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [newStatus, setNewStatus] = useState("");
  const [updating, setUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchOrder = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminOrderById(orderId);
      const orderData =
        response.order || response.data?.order || response.data || response;

      setOrder(orderData);
      setNewStatus(orderData.orderStatus || "pending");
    } catch (err) {
      console.error("Fetch Order Details Error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to fetch order details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const handleStatusUpdate = async () => {
    if (!order || newStatus === order.orderStatus) return;

    try {
      setUpdating(true);
      setError("");
      setSuccessMessage("");

      await updateAdminOrderStatus(orderId, newStatus);
      setOrder((prev) => ({
        ...prev,
        orderStatus: newStatus,
      }));
      setSuccessMessage("Order status updated successfully.");
    } catch (err) {
      console.error("Update Order Status Error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to update order status."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#e5d9d5] border-t-[#4A2530]" />
          <p className="mt-3 text-xs font-medium text-zinc-500">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="space-y-4">
        <Link
          to="/admin/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#4A2530]"
        >
          <ArrowLeft size={14} />
          Back to Orders
        </Link>

        <div className="rounded-2xl border border-red-200 bg-red-50/80 p-5 text-sm font-medium text-red-700">
          {error}
        </div>

        <button
          type="button"
          onClick={fetchOrder}
          className="rounded-xl bg-[#4A2530] px-4 py-2 text-xs font-semibold text-white hover:bg-[#351923]"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!order) return null;

  const items = order.items || [];
  const customer = order.user || {};
  const currency = order.currency || "INR";

  const totalItems = items.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to="/admin/orders"
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition hover:text-zinc-950"
        >
          <ArrowLeft size={14} />
          Back to Orders
        </Link>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          Order Details
        </h1>
        <p className="mt-1 text-xs text-zinc-500">
          Placed on {formatDate(order.createdAt)}
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-700">
          {successMessage}
        </div>
      )}

      {/* Top Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Order Total
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-950">
            {formatCurrency(order.totalAmount, currency)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{totalItems} item(s)</p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Payment Status
          </p>
          <div className="mt-3">
            <StatusBadge status={order.paymentStatus} />
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Order Status
          </p>
          <div className="mt-3">
            <StatusBadge status={order.orderStatus} />
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
        <div className="border-b border-zinc-100 px-5 py-4">
          <h2 className="text-base font-bold text-zinc-950">
            Customer Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Customer Name
            </p>
            <p className="mt-1 text-sm font-semibold text-zinc-900">
              {customer.name || "Unknown Customer"}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Email Address
            </p>
            <p className="mt-1 break-all text-sm font-medium text-zinc-800">
              {customer.email || "Not available"}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Customer ID
            </p>
            <p className="mt-1 break-all font-mono text-xs text-zinc-600">
              {customer._id || order.user || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Purchased Products */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
        <div className="border-b border-zinc-100 px-5 py-4">
          <h2 className="text-base font-bold text-zinc-950">
            Ordered Products
          </h2>
        </div>

        {items.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">
            No products found in this order.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left">
              <thead className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Quantity</th>
                  <th className="px-5 py-3.5 text-right">Subtotal</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 text-sm">
                {items.map((item, index) => {
                  const price = item.price || 0;
                  const quantity = item.quantity || 0;
                  const subtotal = price * quantity;
                  const productName =
                    item.name || item.product?.name || "Unnamed Product";

                  return (
                    <tr key={item._id || item.product?._id || index}>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-zinc-900">
                          {productName}
                        </p>
                        {item.product?._id && (
                          <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                            ID: {item.product._id}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-3.5 font-mono text-xs text-zinc-700">
                        {formatCurrency(price, currency)}
                      </td>

                      <td className="px-5 py-3.5 font-mono text-xs text-zinc-700">
                        {quantity}
                      </td>

                      <td className="px-5 py-3.5 text-right font-mono text-xs font-bold text-zinc-950">
                        {formatCurrency(subtotal, currency)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-end border-t border-zinc-100 bg-zinc-50/60 p-5">
          <div className="w-full max-w-xs space-y-2">
            <div className="flex justify-between text-xs text-zinc-500">
              <span>Total Items</span>
              <span className="font-mono font-semibold text-zinc-800">
                {totalItems}
              </span>
            </div>

            <div className="flex items-baseline justify-between border-t border-zinc-200/80 pt-2">
              <span className="text-sm font-bold text-[#241b1d]">
                Total Amount
              </span>
              <span className="font-mono text-lg font-bold text-[#4A2530]">
                {formatCurrency(order.totalAmount, currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;