const express = require("express");
const router = express.Router();

const { createPaymentOrder,verifyPayment } = require("../controllers/paymentController");
const {protect} = require("../middleware/authMiddleware");
const { customerOnly } = require("../middleware/adminMiddleware");

router.use(protect, customerOnly);

router.post("/create-order", createPaymentOrder);
router.post("/verify", verifyPayment);

module.exports = router;