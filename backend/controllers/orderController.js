
const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");

// ============================================
// HELPER: VALIDATE MONGODB ID
// ============================================

const isValidId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
};

// 1. GET ALL ORDERS

const getAllOrders = asyncHandler(async (req, res) => {
    const {
        search,
        orderStatus,
        paymentStatus,
        page = 1,
        limit = 10
    } = req.query;

    const pageNumber = Math.max(Number(page) || 1, 1);

    const limitNumber = Math.min(
        Math.max(Number(limit) || 10, 1),
        100
    );

    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    // Filter by order status
    if (orderStatus) {
        const allowedOrderStatuses = [
            "pending",
            "completed",
            "cancelled"
        ];

        if (!allowedOrderStatuses.includes(orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        filter.orderStatus = orderStatus;
    }

    // Filter by payment status
    if (paymentStatus) {
        const allowedPaymentStatuses = [
            "pending",
            "paid",
            "failed",
            "refunded"
        ];

        if (!allowedPaymentStatuses.includes(paymentStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment status"
            });
        }

        filter.paymentStatus = paymentStatus;
    }

    // Search by order ID
    if (search && search.trim()) {
        const searchValue = search.trim();

        if (isValidId(searchValue)) {
            filter._id = searchValue;
        } else {
            return res.status(200).json({
                success: true,
                count: 0,
                totalOrders: 0,
                currentPage: pageNumber,
                totalPages: 0,
                orders: []
            });
        }
    }

    const [orders, totalOrders] = await Promise.all([
        Order.find(filter)
            .populate("user", "name email")
            .populate("items.product", "name slug images")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNumber),

        Order.countDocuments(filter)
    ]);

    res.status(200).json({
        success: true,
        count: orders.length,
        totalOrders,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalOrders / limitNumber),
        orders
    });
});

// 2. GET SINGLE ORDER

const getOrderById = asyncHandler(async (req, res) => {

    const id = req.params.id || req.params.orderId;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID"
        });
    }

    const order = await Order.findById(id)
        .populate("user", "name email")
        .populate("items.product", "name slug images price");

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found"
        });
    }

    res.status(200).json({
        success: true,
        order
    });
});
// 3. UPDATE ORDER STATUS

const updateOrderStatus = asyncHandler(async (req, res) =>    {
    const { id } = req.params;
    const { orderStatus } = req.body;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID"
        });
    }

    const allowedStatuses = [
        "pending",
        "completed",
        "cancelled"
    ];

    if (!allowedStatuses.includes(orderStatus)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order status"
        });
    }

    const order = await Order.findById(id);

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found"
        });
    }

    // Already cancelled order cannot be changed
    if (order.orderStatus === "cancelled") {
        return res.status(400).json({
            success: false,
            message: "Cancelled order cannot be updated"
        });
    }

    // Paid order cannot be cancelled without refund handling
    if (
        order.paymentStatus === "paid" &&
        orderStatus === "cancelled"
    ) {
        return res.status(400).json({
            success: false,
            message: "Paid orders must be refunded through the refund process before cancellation"
        });
    }

    // Completed order requires successful payment
    if (
        orderStatus === "completed" &&
        order.paymentStatus !== "paid"
    ) {
        return res.status(400).json({
            success: false,
            message: "Only paid orders can be marked as completed"
        });
    }

    order.orderStatus = orderStatus;

    await order.save();

    const updatedOrder = await Order.findById(order._id)
        .populate("user", "name email")
        .populate("items.product", "name slug images");

    res.status(200).json({
        success: true,
        message: "Order status updated successfully",
        order: updatedOrder
    });
});

// 4. CANCEL ORDER

const cancelOrder = asyncHandler(async (req, res) =>    {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID"
        });
    }

    const order = await Order.findById(id);

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found"
        });
    }

    if (order.orderStatus === "cancelled") {
        return res.status(400).json({
            success: false,
            message: "Order is already cancelled"
        });
    }

    // Paid orders require a refund process
    if (order.paymentStatus === "paid") {
        return res.status(400).json({
            success: false,
            message: "Paid order cannot be cancelled directly. Refund is required first."
        });
    }

    order.orderStatus = "cancelled";

    await order.save();

    res.status(200).json({
        success: true,
        message: "Order cancelled successfully",
        order
    });
});

// 5. GET ORDER STATISTICS

const getOrderStats = asyncHandler(async (req, res) => {
    const [
        totalOrders,
        pendingOrders,
        completedOrders,
        cancelledOrders,
        paidOrders,
        failedPayments,
        refundedOrders,
        revenueResult
    ] = await Promise.all([
        Order.countDocuments(),

        Order.countDocuments({
            orderStatus: "pending"
        }),

        Order.countDocuments({
            orderStatus: "completed"
        }),

        Order.countDocuments({
            orderStatus: "cancelled"
        }),

        Order.countDocuments({
            paymentStatus: "paid"
        }),

        Order.countDocuments({
            paymentStatus: "failed"
        }),

        Order.countDocuments({
            paymentStatus: "refunded"
        }),

        Order.aggregate([
            {
                $match: {
                    paymentStatus: "paid"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ])
    ]);

    const totalRevenue = revenueResult.length > 0
        ? revenueResult[0].totalRevenue
        : 0;

    res.status(200).json({
        success: true,
        stats: {
            totalOrders,
            pendingOrders,
            completedOrders,
            cancelledOrders,
            paidOrders,
            failedPayments,
            refundedOrders,
            totalRevenue
        }
    });
});

module.exports = {
    getAllOrders,
    getOrderById,
    updateOrderStatus,
    cancelOrder,
    getOrderStats
};
