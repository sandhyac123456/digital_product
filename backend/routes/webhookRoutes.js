
const express = require("express");
const router = express.Router();

const {
  handleRazorpayWebhook,
} = require("../controllers/webhookController");

// Razorpay webhook requires the raw request body
router.post(
  "/payment",
  express.raw({ type: "application/json" }),
  handleRazorpayWebhook
);

module.exports = router;
