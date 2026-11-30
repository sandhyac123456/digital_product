
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getAdminOrderById,
  updateAdminOrderStatus,
} from "../../services/adminOrderService";

const formatCurrency = (amount, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount || 0);
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const getStatusStyle = (status) => {
  const styles = {
    pending: "bg-yellow-100 text-yellow-700",
    paid: "bg-green-100 text-green-700",
    completed: "bg-green-100 text-green-700",
    failed: "bg-red-100 text-red-700",
    cancelled: "bg-red-100 text-red-700",
    refunded: "bg-purple-100 text-purple-700",
  };

  return styles[status?.toLowerCase()] || "bg-gray-100 text-gray-600";
};

const StatusBadge = ({ status }) => (
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
      getStatusStyle(status)
    }`}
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
        response.order ||
        response.data?.order ||
        response.data ||
        response;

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
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
          <p className="text-sm text-gray-500">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="p-6">
        <Link
          to="/admin/orders"
          className="mb-5 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Orders
        </Link>

        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
          {error}
        </div>

        <button
          onClick={fetchOrder}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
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
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <Link
          to="/admin/orders"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Orders
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Order Details
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Success */}
        {successMessage && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {successMessage}
          </div>
        )}

        {/* Top Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* Order Info */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Order Total</p>

            <h2 className="mt-2 text-2xl font-bold text-gray-800">
              {formatCurrency(order.totalAmount, currency)}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {totalItems} item(s)
            </p>
          </div>

          {/* Payment */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Payment Status</p>

            <div className="mt-3">
              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>

          {/* Order Status */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Order Status</p>

            <div className="mt-3">
              <StatusBadge status={order.orderStatus} />
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-800">
              Customer Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase text-gray-500">
                Customer Name
              </p>

              <p className="mt-1 font-medium text-gray-800">
                {customer.name || "Unknown Customer"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-500">
                Email Address
              </p>

              <p className="mt-1 break-all font-medium text-gray-800">
                {customer.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-500">
                Customer ID
              </p>

              <p className="mt-1 break-all text-sm text-gray-700">
                {customer._id || order.user || "-"}
              </p>
            </div>
          </div>
        </div>

        {/* Purchased Products */}
        <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-800">
              Ordered Products
            </h2>
          </div>

          {items.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-500">
              No products found in this order.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-5 py-3 text-xs font-semibold uppercase text-gray-500">
                      Product
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase text-gray-500">
                      Price
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase text-gray-500">
                      Quantity
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold uppercase text-gray-500">
                      Subtotal
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {items.map((item, index) => {
                    const price = item.price || 0;
                    const quantity = item.quantity || 0;
                    const subtotal = price * quantity;

                    const productName =
                      item.name ||
                      item.product?.name ||
                      "Unnamed Product";

                    return (
                      <tr key={item._id || item.product?._id || index}>
                        <td className="px-5 py-4">
                          <p className="font-medium text-gray-800">
                            {productName}
                          </p>

                          {item.product?._id && (
                            <p className="mt-1 text-xs text-gray-500">
                              Product ID: {item.product._id}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {formatCurrency(price, currency)}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {quantity}
                        </td>

                        <td className="px-5 py-4 font-medium text-gray-800">
                          {formatCurrency(subtotal, currency)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Order Total */}
          <div className="flex justify-end border-t border-gray-200 bg-gray-50 p-5">
            <div className="w-full max-w-xs">
              <div className="flex justify-between gap-5 text-sm text-gray-600">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="mt-3 flex justify-between gap-5">
                <span className="font-semibold text-gray-800">
                  Total Amount
                </span>

                <span className="text-lg font-bold text-indigo-600">
                  {formatCurrency(order.totalAmount, currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;
