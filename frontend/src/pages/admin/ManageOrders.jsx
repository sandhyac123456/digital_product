
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAdminOrders } from "../../services/adminOrderService";

const formatCurrency = (amount, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount || 0);
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusStyle = (status) => {
  const styles = {
    paid: "bg-green-100 text-green-700",
    completed: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    failed: "bg-red-100 text-red-700",
    cancelled: "bg-red-100 text-red-700",
    refunded: "bg-purple-100 text-purple-700",
  };

  return styles[status?.toLowerCase()] || "bg-gray-100 text-gray-600";
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
      getStatusStyle(status)
    }`}
  >
    {status || "Unknown"}
  </span>
);

const ManageOrders = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [orderFilter, setOrderFilter] = useState("all");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminOrders();

      const ordersData =
        response.orders ||
        response.data?.orders ||
        response.data ||
        [];

      setOrders(Array.isArray(ordersData) ? ordersData : []);
    } catch (err) {
      console.error("Fetch Orders Error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const customerName = order.user?.name || "";
      const customerEmail = order.user?.email || "";
      const orderId = order._id || "";

      const searchText = search.toLowerCase();

      const matchesSearch =
        orderId.toLowerCase().includes(searchText) ||
        customerName.toLowerCase().includes(searchText) ||
        customerEmail.toLowerCase().includes(searchText);

      const matchesPayment =
        paymentFilter === "all" ||
        order.paymentStatus === paymentFilter;

      const matchesOrderStatus =
        orderFilter === "all" ||
        order.orderStatus === orderFilter;

      return (
        matchesSearch &&
        matchesPayment &&
        matchesOrderStatus
      );
    });
  }, [orders, search, paymentFilter, orderFilter]);

  const totalOrders = orders.length;

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "paid"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((total, order) => total + (order.totalAmount || 0), 0);

  const handleViewDetails = (orderId) => {
    navigate(`/admin/orders/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              Manage Orders
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View, search and manage customer orders.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Refreshing..." : "↻ Refresh Orders"}
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Orders</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-800">
              {totalOrders}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Paid Orders</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {paidOrders}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Orders</p>
            <h2 className="mt-2 text-2xl font-bold text-yellow-600">
              {pendingOrders}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Paid Revenue</p>
            <h2 className="mt-2 text-xl font-bold text-indigo-600">
              {formatCurrency(totalRevenue)}
            </h2>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {/* Search */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Search Orders
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, customer or email..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Payment Filter */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Payment Status
              </label>

              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
              >
                <option value="all">All Payment Statuses</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>

            {/* Order Filter */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Order Status
              </label>

              <select
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
              >
                <option value="all">All Order Statuses</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-800">All Orders</h2>

            <span className="text-sm text-gray-500">
              {filteredOrders.length} orders found
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600"></div>
                <p className="text-sm text-gray-500">
                  Loading orders...
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="p-10 text-center">
              <p className="font-medium text-red-600">{error}</p>

              <button
                onClick={fetchOrders}
                className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-12 text-center">
              <div className="mb-3 text-4xl">📦</div>

              <h3 className="font-semibold text-gray-700">
                No orders found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                No orders match your current search or filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left">

                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Order ID
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Customer
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Date
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Items
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Amount
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Payment
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Order Status
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-gray-50"
                    >
                      {/* Order ID */}
                      <td className="px-5 py-4">
                        <span className="font-medium text-indigo-600">
                          #{order._id?.slice(-8).toUpperCase()}
                        </span>
                      </td>

                      {/* Customer */}
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-800">
                          {order.user?.name || "Unknown Customer"}
                        </div>

                        <div className="mt-1 text-xs text-gray-500">
                          {order.user?.email || "No email"}
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {formatDate(order.createdAt)}
                      </td>

                      {/* Items */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {order.items?.reduce(
                          (total, item) => total + (item.quantity || 0),
                          0
                        ) || 0}
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {formatCurrency(
                          order.totalAmount,
                          order.currency || "INR"
                        )}
                      </td>

                      {/* Payment */}
                      <td className="px-5 py-4">
                        <StatusBadge status={order.paymentStatus} />
                      </td>

                      {/* Order Status */}
                      <td className="px-5 py-4">
                        <StatusBadge status={order.orderStatus} />
                      </td>

                      {/* Action */}
                      <td className="px-5 py-4">
                        <button
  onClick={() => {
    console.log("FULL ORDER:", order);
    console.log("ORDER ID:", order._id);
    console.log("ORDER ID TYPE:", typeof order._id);
    handleViewDetails(order._id);
  }}
  className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-600 transition hover:bg-indigo-100"
>
  View Details
</button>
                      </td>
                    </tr>
                  ))}

                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Footer */}
        {!loading && !error && (
          <div className="mt-4 flex flex-col justify-between gap-2 text-sm text-gray-500 sm:flex-row">
            <p>
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default ManageOrders;
