const express = require("express");
const router = express.Router();

const {
  getStoreSettings,
  updateStoreSettings,
} = require("../controllers/storeSettingsController");

const { protect} = require("../middleware/authMiddleware");
const {adminOnly} = require("../middleware/adminMiddleware");

// Public: Fetch store settings
router.get("/", getStoreSettings);

// Admin only: Update store settings
router.put("/", protect, adminOnly, updateStoreSettings);

module.exports = router;