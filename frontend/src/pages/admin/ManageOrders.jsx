import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, RefreshCw, Inbox, ArrowUpRight } from "lucide-react";
import { getAdminOrders } from "../../services/adminOrderService";

const formatCurrency = (amount, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount || 0);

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
    paid: "bg-emerald-50 text-emerald-700",
    completed: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    failed: "bg-red-50 text-red-700",
    cancelled: "bg-red-50 text-red-700",
    refunded: "bg-indigo-50 text-indigo-700",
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
        response.orders || response.data?.orders || response.data || [];
      setOrders(Array.isArray(ordersData) ? ordersData : []);
    } catch (err) {
      console.error("Fetch Orders Error:", err);
      setError(
        err.response?.data?.message || err.message || "Failed to fetch orders."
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
        paymentFilter === "all" || order.paymentStatus === paymentFilter;

      const matchesOrderStatus =
        orderFilter === "all" || order.orderStatus === orderFilter;

      return matchesSearch && matchesPayment && matchesOrderStatus;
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

  const controlClass =
    "h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 text-sm text-zinc-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Manage Orders
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Search, filter, and inspect customer transactions.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          {loading ? "Refreshing..." : "Refresh Orders"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Total Orders
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-950">
            {totalOrders}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Paid Orders
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-600">
            {paidOrders}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Pending Orders
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-amber-600">
            {pendingOrders}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Paid Revenue
          </p>
          <p className="mt-2 font-mono text-xl font-bold text-indigo-600">
            {formatCurrency(totalRevenue)}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
              Search
            </label>
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Order ID, customer, or email..."
                className={`${controlClass} pl-10`}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
              Payment Status
            </label>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className={controlClass}
            >
              <option value="all">All Payment Statuses</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
              Order Status
            </label>
            <select
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              className={controlClass}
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
      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
          <h2 className="text-base font-bold text-zinc-950">All Orders</h2>
          <span className="font-mono text-xs font-medium text-zinc-500">
            {filteredOrders.length} found
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-indigo-600" />
              <p className="mt-3 text-xs font-medium text-zinc-500">
                Loading orders...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-red-600">{error}</p>
            <button
              type="button"
              onClick={fetchOrders}
              className="mt-3 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Try Again
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <Inbox size={28} className="mx-auto text-zinc-300" />
            <h3 className="mt-2.5 text-sm font-semibold text-zinc-800">
              No orders found
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              No orders match your current search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left">
              <thead className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Items</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Payment</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 text-sm">
                {filteredOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-zinc-50/80"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-indigo-600">
                      #{order._id?.slice(-8).toUpperCase()}
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="text-xs font-semibold text-zinc-900">
                        {order.user?.name || "Unknown Customer"}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {order.user?.email || "No email"}
                      </div>
                    </td>

                    <td className="px-5 py-3.5 text-xs text-zinc-600">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-3.5 font-mono text-xs text-zinc-700">
                      {order.items?.reduce(
                        (total, item) => total + (item.quantity || 0),
                        0
                      ) || 0}
                    </td>

                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-zinc-950">
                      {formatCurrency(
                        order.totalAmount,
                        order.currency || "INR"
                      )}
                    </td>

                    <td className="px-5 py-3.5">
                      <StatusBadge status={order.paymentStatus} />
                    </td>

                    <td className="px-5 py-3.5">
                      <StatusBadge status={order.orderStatus} />
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleViewDetails(order._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700"
                      >
                        Details
                        <ArrowUpRight size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageOrders;