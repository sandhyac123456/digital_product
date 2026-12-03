
const express = require("express");
const router = express.Router();

const {
    adminOnly,
    sellerOnly
} = require("../middleware/adminMiddleware");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    createStore,
    getMyStore,
    updateMyStore,
    updateStoreImages,
    getPendingStores,
    approveStore,
    rejectStore,
    getPublicStore
} = require("../controllers/storeController");

// Customer can create store after login
router.post("/", protect, createStore);

// Seller-only store management
router.get("/my-store", protect, getMyStore);

router.put("/my-store", protect, sellerOnly, updateMyStore);

router.put(
    "/my-store/images",
    protect,
    sellerOnly,
    upload.fields([
        { name: "logo", maxCount: 1 },
        { name: "banner", maxCount: 1 }
    ]),
    updateStoreImages
);

// Admin-only store management
router.get(
    "/admin/pending",
    protect,
    adminOnly,
    getPendingStores
);

router.patch(
    "/admin/:id/approve",
    protect,
    adminOnly,
    approveStore
);

router.patch(
    "/admin/:id/reject",
    protect,
    adminOnly,
    rejectStore
);

// Public store
router.get("/:slug", getPublicStore);

module.exports = router;
