const express = require("express");
const router = express.Router();

// Admin Dashboard Controller
const { getAdminDashboard } = require("../controllers/adminController");

// Order Controller
const {
    getAllOrders,
    getOrderById,
    updateOrderStatus,
    cancelOrder,
    getOrderStats
} = require("../controllers/orderController");

// Middlewares
const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// ============================================
// ADMIN DASHBOARD
// ============================================
router.get("/dashboard", protect, adminOnly, getAdminDashboard);

// ============================================
// ADMIN ORDER ROUTES
// ============================================

// Get all orders
router.get("/orders", protect, adminOnly, getAllOrders);

// Get order statistics
router.get("/orders/stats", protect, adminOnly, getOrderStats);

// Get single order details
router.get("/orders/:id", protect, adminOnly, getOrderById);

// Update order status
router.patch("/orders/:id/status", protect, adminOnly, updateOrderStatus);

// Cancel order
router.patch("/orders/:id/cancel", protect, adminOnly, cancelOrder);

module.exports = router;