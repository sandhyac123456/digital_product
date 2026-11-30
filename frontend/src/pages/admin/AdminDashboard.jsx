import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  RefreshCw,
  Plus,
  ArrowRight,
  Inbox,
} from "lucide-react";
import { getAdminDashboard } from "../../services/adminService";

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminDashboard();

      if (response.success) {
        setDashboardData(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const formatCurrency = (amount) => {
    return `₹${(amount || 0).toLocaleString("en-IN")}`;
  };

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(dashboardData?.totalRevenue),
      subtitle: "Cumulative store earnings",
      icon: IndianRupee,
      badge: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Total Orders",
      value: dashboardData?.totalOrders ?? 0,
      subtitle: "All placed orders",
      icon: ShoppingBag,
      badge: "bg-indigo-50 text-indigo-700",
    },
    {
      title: "Total Products",
      value: dashboardData?.totalProducts ?? 0,
      subtitle: "Catalog items",
      icon: Package,
      badge: "bg-zinc-100 text-zinc-800",
    },
    {
      title: "Total Customers",
      value: dashboardData?.totalCustomers ?? 0,
      subtitle: "Registered accounts",
      icon: Users,
      badge: "bg-amber-50 text-amber-700",
    },
  ];

  const overviewCards = [
    {
      title: "Today's Sales",
      value: formatCurrency(dashboardData?.todaySales),
      description: "Revenue generated today",
      icon: TrendingUp,
      badge: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Pending Orders",
      value: dashboardData?.pendingOrders ?? 0,
      description: "Awaiting fulfillment",
      icon: Clock,
      badge: "bg-amber-50 text-amber-700",
    },
    {
      title: "Paid Orders",
      value: dashboardData?.paidOrders ?? 0,
      description: "Payment confirmed",
      icon: CheckCircle2,
      badge: "bg-indigo-50 text-indigo-700",
    },
  ];

  const recentOrders = dashboardData?.recentOrders || [];
  const topProducts = dashboardData?.topProducts || [];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Track revenue, recent orders, and top-performing products.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-950 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            {loading ? "Refreshing..." : "Refresh"}
          </button>

          <Link
            to="/admin/products/add"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            <Plus size={16} />
            Add Product
          </Link>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-10 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-indigo-600" />
          <p className="mt-3 text-sm font-medium text-zinc-500">
            Loading dashboard metrics...
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50/80 p-5">
          <p className="text-sm font-semibold text-red-700">{error}</p>
          <button
            type="button"
            onClick={fetchDashboard}
            className="mt-2.5 text-xs font-semibold text-red-700 underline underline-offset-4 hover:text-red-900"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Dashboard Content */}
      {!loading && !error && (
        <>
          {/* Main Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-zinc-200/90 bg-white p-5 transition hover:border-zinc-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {stat.title}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.badge}`}
                    >
                      <Icon size={17} />
                    </span>
                  </div>

                  <p className="mt-3.5 font-mono text-2xl font-bold tracking-tight text-zinc-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">{stat.subtitle}</p>
                </div>
              );
            })}
          </section>

          {/* Sales Overview */}
          <section>
            <h2 className="mb-3.5 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Sales &amp; Order Pulse
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {overviewCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 transition hover:border-zinc-300"
                  >
                    <div>
                      <p className="text-xs font-medium text-zinc-500">
                        {card.title}
                      </p>
                      <p className="mt-1.5 font-mono text-xl font-bold text-zinc-950">
                        {card.value}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">
                        {card.description}
                      </p>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.badge}`}
                    >
                      <Icon size={18} />
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent Orders & Top Products Grid */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            {/* Recent Orders */}
            <section className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white xl:col-span-8">
              <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
                <div>
                  <h2 className="text-base font-bold text-zinc-950">
                    Recent Orders
                  </h2>
                  <p className="text-xs text-zinc-500">
                    Latest customer transactions
                  </p>
                </div>

                <Link
                  to="/admin/orders"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  View All
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    <tr>
                      <th className="whitespace-nowrap px-5 py-3">Order</th>
                      <th className="whitespace-nowrap px-5 py-3">Customer</th>
                      <th className="whitespace-nowrap px-5 py-3">Amount</th>
                      <th className="whitespace-nowrap px-5 py-3">Payment</th>
                      <th className="whitespace-nowrap px-5 py-3">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-zinc-100 text-sm">
                    {recentOrders.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="px-5 py-12 text-center">
                          <Inbox
                            size={28}
                            className="mx-auto text-zinc-300"
                          />
                          <p className="mt-2.5 text-sm font-semibold text-zinc-700">
                            No orders yet
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            Orders will appear here once customers check out.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      recentOrders.map((order) => (
                        <tr
                          key={order._id}
                          className="transition hover:bg-zinc-50/80"
                        >
                          <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-semibold text-zinc-900">
                            #{order._id.slice(-6).toUpperCase()}
                          </td>

                          <td className="px-5 py-3.5">
                            <p className="whitespace-nowrap text-xs font-semibold text-zinc-900">
                              {order.user?.name || "Unknown Customer"}
                            </p>
                            <p className="text-[11px] text-zinc-500">
                              {order.user?.email || ""}
                            </p>
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-semibold text-zinc-900">
                            {formatCurrency(order.totalAmount)}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5">
                            <span
                              className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold capitalize ${
                                order.paymentStatus === "paid"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : order.paymentStatus === "failed"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-amber-50 text-amber-700"
                              }`}
                            >
                              {order.paymentStatus}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5">
                            <span
                              className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold capitalize ${
                                order.orderStatus === "completed"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : order.orderStatus === "cancelled"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-indigo-50 text-indigo-700"
                              }`}
                            >
                              {order.orderStatus}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Top Selling Products */}
            <section className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white xl:col-span-4">
              <div className="border-b border-zinc-100 px-5 py-4">
                <h2 className="text-base font-bold text-zinc-950">
                  Top Products
                </h2>
                <p className="text-xs text-zinc-500">
                  Best-performing items by sales
                </p>
              </div>

              {topProducts.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <Package size={28} className="mx-auto text-zinc-300" />
                  <p className="mt-2.5 text-sm font-semibold text-zinc-700">
                    No product sales yet
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Top sellers will show up after your first sale.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-zinc-100">
                  {topProducts.map((product, idx) => (
                    <div
                      key={product._id}
                      className="flex items-center justify-between gap-3 px-5 py-3.5 transition hover:bg-zinc-50/70"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-zinc-100 font-mono text-xs font-semibold text-zinc-600">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-zinc-900">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            {product.totalSold} sold
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 font-mono text-xs font-bold text-zinc-950">
                        {formatCurrency(product.revenue)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;