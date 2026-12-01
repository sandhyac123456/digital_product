const express = require("express");
const router = express.Router();

const {adminOnly} = require("../middleware/adminMiddleware")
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

// Create Store
router.post("/", protect, createStore);

// Get My Store
router.get("/my-store", protect, getMyStore);

// Update My Store
router.put("/my-store", protect, updateMyStore);

// Update Store Images
router.put(
    "/my-store/images",
    protect,
    upload.fields([
        { name: "logo", maxCount: 1 },
        { name: "banner", maxCount: 1 }
    ]),
    updateStoreImages
);

// Admin Store Routes

router.get("/admin/pending", protect, adminOnly, getPendingStores);

router.patch("/admin/:id/approve", protect, adminOnly, approveStore);

router.patch("/admin/:id/reject", protect, adminOnly, rejectStore);

router.get("/:slug", getPublicStore);

module.exports = router;