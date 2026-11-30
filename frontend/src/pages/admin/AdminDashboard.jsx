
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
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
      subtitle: "Total earnings",
      icon: "₹",
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Total Orders",
      value: dashboardData?.totalOrders ?? 0,
      subtitle: "All orders",
      icon: "🛒",
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Total Products",
      value: dashboardData?.totalProducts ?? 0,
      subtitle: "Products available",
      icon: "📦",
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Total Customers",
      value: dashboardData?.totalCustomers ?? 0,
      subtitle: "Registered customers",
      icon: "👥",
      color: "bg-orange-100 text-orange-700",
    },
  ];

  const overviewCards = [
    {
      title: "Today's Sales",
      value: formatCurrency(dashboardData?.todaySales),
      description: "Revenue generated today",
      icon: "💰",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Pending Orders",
      value: dashboardData?.pendingOrders ?? 0,
      description: "Orders awaiting processing",
      icon: "⏳",
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Paid Orders",
      value: dashboardData?.paidOrders ?? 0,
      description: "Successfully paid orders",
      icon: "✅",
      color: "bg-sky-50 text-sky-700",
    }
  ];

  const recentOrders = dashboardData?.recentOrders || [];
  const topProducts = dashboardData?.topProducts || [];

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>

          <Link
            to="/admin/products/add"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            + Add Product
          </Link>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
          <p className="font-medium text-gray-600">
            Loading dashboard data...
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-medium text-red-700">{error}</p>

          <button
            onClick={fetchDashboard}
            className="mt-3 text-sm font-medium text-red-700 underline"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Dashboard Content */}
      {!loading && !error && (
        <>
          {/* Main Statistics */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Store Statistics
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Overall performance of your digital store
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                    >
                      <span className="text-xl">{stat.icon}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-gray-500">
                    {stat.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Sales Overview */}
          <section>
            <h2 className="mb-4 text-lg font-semibold text-gray-800">
              Sales Overview
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {overviewCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}
                    >
                      <span className="text-xl">{card.icon}</span>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {card.title}
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-gray-800">
                        {card.value}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-gray-500">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Orders */}
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-semibold text-gray-800">
                  Recent Orders
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Latest customer orders
                </p>
              </div>

              <Link
                to="/admin/orders"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                View All →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="whitespace-nowrap px-5 py-4">Order ID</th>
                    <th className="whitespace-nowrap px-5 py-4">Customer</th>
                    <th className="whitespace-nowrap px-5 py-4">Amount</th>
                    <th className="whitespace-nowrap px-5 py-4">Payment</th>
                    <th className="whitespace-nowrap px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-5 py-12 text-center">
                        <div className="text-4xl">🛒</div>

                        <p className="mt-3 font-medium text-gray-600">
                          No orders yet
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          Orders will appear here when customers purchase products.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    recentOrders.map((order) => (
                      <tr
                        key={order._id}
                        className="border-t border-gray-100 hover:bg-gray-50"
                      >
                        <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-gray-700">
                          #{order._id.slice(-6).toUpperCase()}
                        </td>

                        <td className="px-5 py-4">
                          <p className="whitespace-nowrap text-sm font-medium text-gray-800">
                            {order.user?.name || "Unknown Customer"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {order.user?.email || ""}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-gray-800">
                          {formatCurrency(order.totalAmount)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              order.paymentStatus === "paid"
                                ? "bg-green-100 text-green-700"
                                : order.paymentStatus === "failed"
                                ? "bg-red-100 text-red-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              order.orderStatus === "completed"
                                ? "bg-green-100 text-green-700"
                                : order.orderStatus === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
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
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <h2 className="font-semibold text-gray-800">
                Top Selling Products
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your most popular digital products
              </p>
            </div>

            {topProducts.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <div className="text-4xl">📦</div>

                <p className="mt-3 font-medium text-gray-600">
                  No product sales yet
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Best-selling products will appear here after your first sale.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {topProducts.map((product) => (
                  <div
                    key={product._id}
                    className="flex items-center justify-between gap-4 px-5 py-4"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {product.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {product.totalSold} sales
                      </p>
                    </div>

                    <p className="font-semibold text-gray-800">
                      {formatCurrency(product.revenue)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

    </div>
  );
}

export default AdminDashboard;
