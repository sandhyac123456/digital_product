
const express = require("express");
const router = express.Router();

const {
    getAllOrders,
    getOrderById,
    updateOrderStatus,
    cancelOrder,
    getOrderStats
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

router.use(protect, adminOnly);

router.get("/stats", getOrderStats);
router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.patch("/:id/status", updateOrderStatus);
router.patch("/:id/cancel", cancelOrder);

module.exports = router;
