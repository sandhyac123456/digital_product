const express = require("express");
const router = express.Router();

const {
    testOrderConfirmationEmail,
} = require("../controllers/emailController");

// Test Order Confirmation Email
router.post("/test-order-confirmation", testOrderConfirmationEmail);

module.exports = router;