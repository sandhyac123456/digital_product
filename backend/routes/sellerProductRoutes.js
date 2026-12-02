const express = require("express");
const router = express.Router();
const uploadDigitalFile = require("../middleware/uploadDigitalFileMiddleware");
const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/authMiddleware");
const { sellerOnly } = require("../middleware/adminMiddleware");
const {
    createSellerProduct,
    getMySellerProducts,
    updateSellerProduct,
    updateSellerProductStatus,
    uploadSellerDigitalFile,
    removeSellerDigitalFile,
    deleteSellerProduct,
    getSellerDashboardStats,
    getSellerRecentOrders,
    uploadProductImages,
} = require("../controllers/productController");
const { uploadDigitalFiles } = require("../controllers/digitalFileController");

router.use(protect, sellerOnly);

// Create Product
router.post("/", createSellerProduct);

// Upload Seller Product Images
router.post(
    "/upload-images",
    upload.array("images", 10),
    uploadProductImages
);

// Upload Seller Digital Files
router.post(
    "/upload-digital-files",
    uploadDigitalFile.array("files", 10),
    uploadDigitalFiles
);

// Get My Products
router.get("/my-products", getMySellerProducts);

// Update My Product
router.put("/:id", updateSellerProduct);

router.patch("/:id/status", updateSellerProductStatus);

// Delete My Product
router.delete("/:id", deleteSellerProduct);

router.post(
    "/:id/files",
    uploadDigitalFile.single("file"),
    uploadSellerDigitalFile
);

router.delete("/:id/files/:fileId", removeSellerDigitalFile);

router.get(
    "/dashboard/stats",
    getSellerDashboardStats
);

// Recent Orders
router.get("/orders", getSellerRecentOrders);

module.exports = router;