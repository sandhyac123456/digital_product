
const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    updateProductStatus,
    deleteProduct,
    uploadProductImages,
    getProductLibrary,
    previewProductFile,
    downloadProductFile
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// All Product routes require Admin authentication
router.use(protect, adminOnly);

router.post(
    "/upload-images",
    upload.array("images", 10),
    uploadProductImages
);

// Create product
router.post("/", createProduct);

// Get all products
router.get("/", getAllProducts);

// Product Library - must be before /:id
router.get("/product-library", getProductLibrary);

router.get("/:id/preview/:fileIndex", previewProductFile);

router.get("/:id/download/:fileIndex", downloadProductFile);

// Get single product
router.get("/:id", getProductById);

// Update product
router.put("/:id", updateProduct);

// Publish / Draft
router.patch("/:id/status", updateProductStatus);

// Delete product
router.delete("/:id", deleteProduct);

module.exports = router;
