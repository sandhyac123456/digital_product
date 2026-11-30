
const express = require("express");
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    getMyOrderById,
    cancelMyOrder
} = require("../controllers/customerOrderController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.post("/", createOrder);
router.get("/my", getMyOrders);
router.get("/:id", getMyOrderById);
router.patch("/:id/cancel", cancelMyOrder);

module.exports = router;
