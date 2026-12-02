
const express = require("express");
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    getMyOrderById,
    cancelMyOrder
} = require("../controllers/customerOrderController");

const { protect } = require("../middleware/authMiddleware");
const { customerOnly } = require("../middleware/adminMiddleware");

router.use(protect, customerOnly);

router.post("/", createOrder);
router.get("/my", getMyOrders);
router.get("/:id", getMyOrderById);
router.patch("/:id/cancel", cancelMyOrder);

module.exports = router;
