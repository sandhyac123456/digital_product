const express = require("express");
const router = express.Router();

const {
    createCategory,
    getAllCategories,
    getAllCategoriesAdmin,
    getCategoryById,
    updateCategory,
    updateCategoryStatus,
    deleteCategory
} = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");


// ==========================================
// PUBLIC ROUTES
// ==========================================

// Get all active categories
router.get("/", getAllCategories);

// Get single active category
router.get("/:id", getCategoryById);


// ==========================================
// ADMIN ROUTES
// ==========================================

// Get all categories (active + inactive)
router.get("/admin/all", protect, adminOnly, getAllCategoriesAdmin);

// Create category
router.post("/", protect, adminOnly, createCategory);

// Update category
router.put("/:id", protect, adminOnly, updateCategory);

// Activate / Deactivate category
router.patch("/:id/status", protect, adminOnly, updateCategoryStatus);

// Delete category
router.delete("/:id", protect, adminOnly, deleteCategory);


module.exports = router;