const asyncHandler = require("../utils/asyncHandler");

const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");

// Admin Dashboard API
const getAdminDashboard = asyncHandler(async (req, res) => {
    // Today's date range
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // 1. Total Revenue (only paid orders)
    const revenueResult = await Order.aggregate([
        {
            $match: {
                paymentStatus: "paid"
            }
        },
        {
            $group: {
                _id: null,
                totalRevenue: { $sum: "$totalAmount" }
            }
        }
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    // 2. Total Orders
    const totalOrders = await Order.countDocuments();

    // 3. Total Products
    const totalProducts = await Product.countDocuments();

    // 4. Total Customers
    const totalCustomers = await User.countDocuments({
        role: "customer"
    });

const totalSellers = await User.countDocuments({
    role: "seller"
});

    // 5. Today's Sales
    const todaySalesResult = await Order.aggregate([
        {
            $match: {
                paymentStatus: "paid",
                createdAt: {
                    $gte: today,
                    $lt: tomorrow
                }
            }
        },
        {
            $group: {
                _id: null,
                todaySales: { $sum: "$totalAmount" }
            }
        }
    ]);

    const todaySales = todaySalesResult[0]?.todaySales || 0;

    // 6. Pending Orders
    const pendingOrders = await Order.countDocuments({
        orderStatus: "pending"
    });

    // 7. Paid Orders
    const paidOrders = await Order.countDocuments({
        paymentStatus: "paid"
    });

    // 8. Recent Orders (Latest 5)
    const recentOrders = await Order.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .limit(5)
        .select("user items totalAmount paymentStatus orderStatus createdAt");

    // 9. Top Selling Products
    const topProducts = await Order.aggregate([
        {
            $match: {
                paymentStatus: "paid"
            }
        },
        {
            $unwind: "$items"
        },
        {
            $group: {
                _id: "$items.product",
                name: { $first: "$items.name" },
                totalSold: { $sum: "$items.quantity" },
                revenue: {
                    $sum: {
                        $multiply: [
                            "$items.price",
                            "$items.quantity"
                        ]
                    }
                }
            }
        },
        {
            $sort: {
                totalSold: -1
            }
        },
        {
            $limit: 5
        }
    ]);

    // Response
    res.status(200).json({
        success: true,
        message: "Admin dashboard data fetched successfully",

        admin: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        },

        data: {
            totalRevenue,
            totalOrders,
            totalProducts,
            totalCustomers,
            totalSellers,
            todaySales,
            pendingOrders,
            paidOrders,
            recentOrders,
            topProducts
        }
    });
});

module.exports = {
    getAdminDashboard
};