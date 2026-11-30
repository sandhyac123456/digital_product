
const Category = require("../models/Category");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");

// ============================================
// HELPER: GENERATE SLUG
// ============================================
const generateSlug = (name) => {
    return name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
};

// ============================================
// HELPER: VALIDATE MONGODB ID
// ============================================
const isValidId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
};


// ============================================
// CREATE CATEGORY (ADMIN)
// ============================================
const createCategory = asyncHandler(async (req, res) => {
    const { name, description, image } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Category name is required"
        });
    }

    const trimmedName = name.trim();
    const slug = generateSlug(trimmedName);

    if (!slug) {
        return res.status(400).json({
            success: false,
            message: "Invalid category name"
        });
    }

    // Check duplicate category
    const existingCategory = await Category.findOne({
        $or: [
            { name: trimmedName },
            { slug }
        ]
    });

    if (existingCategory) {
        return res.status(409).json({
            success: false,
            message: "Category already exists"
        });
    }

    const category = await Category.create({
        name: trimmedName,
        slug,
        description: description?.trim() || "",
        image: image?.trim() || "",
        isActive: true
    });

    res.status(201).json({
        success: true,
        message: "Category created successfully",
        category
    });
});


// ============================================
// GET ALL CATEGORIES (PUBLIC)
// Only active categories
// ============================================
const getAllCategories = asyncHandler(async (req, res) => {
    const categories = await Category.find({
        isActive: true
    }).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: categories.length,
        categories
    });
});


// ============================================
// GET ALL CATEGORIES (ADMIN)
// Includes active & inactive categories
// ============================================
const getAllCategoriesAdmin = asyncHandler(async (req, res) => {
    const categories = await Category.find()
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: categories.length,
        categories
    });
});


// ============================================
// GET CATEGORY BY ID (PUBLIC)
// ============================================
const getCategoryById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    const category = await Category.findOne({
        _id: id,
        isActive: true
    });

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    res.status(200).json({
        success: true,
        category
    });
});


// ============================================
// UPDATE CATEGORY (ADMIN)
// ============================================
const updateCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name, description, image } = req.body;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    const category = await Category.findById(id);

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    // Update name and slug
    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name cannot be empty"
            });
        }

        const newName = name.trim();
        const newSlug = generateSlug(newName);

        if (!newSlug) {
            return res.status(400).json({
                success: false,
                message: "Invalid category name"
            });
        }

        // Check duplicate category
        const duplicate = await Category.findOne({
            _id: { $ne: id },
            $or: [
                { name: newName },
                { slug: newSlug }
            ]
        });

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "Another category with this name already exists"
            });
        }

        category.name = newName;
        category.slug = newSlug;
    }

    // Update description
    if (description !== undefined) {
        category.description =
            typeof description === "string"
                ? description.trim()
                : "";
    }

    // Update image
    if (image !== undefined) {
        category.image =
            typeof image === "string"
                ? image.trim()
                : "";
    }

    await category.save();

    res.status(200).json({
        success: true,
        message: "Category updated successfully",
        category
    });
});


// ============================================
// UPDATE CATEGORY STATUS (ADMIN)
// ============================================
const updateCategoryStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    if (typeof isActive !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "isActive must be true or false"
        });
    }

    const category = await Category.findById(id);

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    category.isActive = isActive;
    await category.save();

    res.status(200).json({
        success: true,
        message: `Category ${isActive ? "activated" : "deactivated"} successfully`,
        category
    });
});


// ============================================
// DELETE CATEGORY (ADMIN)
// ============================================
const deleteCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    const category = await Category.findById(id);

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    // Check assigned products
    const productCount = await Product.countDocuments({
        category: id
    });

    if (productCount > 0) {
        return res.status(400).json({
            success: false,
            message: `Cannot delete category. ${productCount} product(s) are assigned to this category.`
        });
    }

    await Category.findByIdAndDelete(id);

    res.status(200).json({
        success: true,
        message: "Category deleted successfully"
    });
});


// ============================================
// EXPORT CONTROLLERS
// ============================================
module.exports = {
    createCategory,
    getAllCategories,
    getAllCategoriesAdmin,
    getCategoryById,
    updateCategory,
    updateCategoryStatus,
    deleteCategory
};
