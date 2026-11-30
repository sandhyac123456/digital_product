
const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");
const Download = require("../models/Download");
const asyncHandler = require("../utils/asyncHandler");
const uploadImage = require("../utils/uploadImage");
const supabase = require("../config/supabase");

const generateSlug = (name) => {
    return name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
};

const isValidId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
};

const createProduct = asyncHandler(async (req, res) => {
    const {
        name,
        description,
        price,
        category,
        images,
        digitalFiles,
        maxDownloads,
        status
    } = req.body;

    if (
        !name ||
        !name.trim() ||
        !description ||
        !description.trim() ||
        price === undefined ||
        !category
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, description, price and category are required"
        });
    }

    if (
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Price must be a valid non-negative number"
        });
    }

    if (!isValidId(category)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    const existingCategory = await Category.findById(category);

    if (!existingCategory) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    if (!existingCategory.isActive) {
        return res.status(400).json({
            success: false,
            message: "Cannot add product to an inactive category"
        });
    }

    const slug = generateSlug(name);

    const existingProduct = await Product.findOne({ slug });

    if (existingProduct) {
        return res.status(409).json({
            success: false,
            message: "A product with this name already exists"
        });
    }

    const productStatus = status || "draft";

    if (!["draft", "published"].includes(productStatus)) {
        return res.status(400).json({
            success: false,
            message: "Status must be draft or published"
        });
    }

    const downloadLimit = maxDownloads === undefined
        ? 5
        : Number(maxDownloads);

    if (
        !Number.isInteger(downloadLimit) ||
        downloadLimit < 1
    ) {
        return res.status(400).json({
            success: false,
            message: "Maximum downloads must be a positive integer"
        });
    }
if (
    productStatus === "published" &&
    (!Array.isArray(digitalFiles) || digitalFiles.length === 0)
) {
    return res.status(400).json({
        success: false,
        message: "Upload product files or images before publishing"
    });
}

const normalizedDigitalFiles = Array.isArray(digitalFiles)
  ? digitalFiles.map((file) => ({
      storageKey: file.storageKey || file.path,
      originalName: file.originalName || file.fileName,
      mimeType: file.mimeType,
      size: file.size || 0,
    }))
  : [];

    const product = await Product.create({
    name: name.trim(),
    slug,
    description: description.trim(),
    price,
    category,
    images: Array.isArray(images) ? images : [],
    digitalFiles: normalizedDigitalFiles,
    maxDownloads: downloadLimit,
    status: productStatus,
    isActive: true
});

    const populatedProduct = await Product.findById(product._id)
        .populate("category", "name slug");

    res.status(201).json({
        success: true,
        message: "Product created successfully",
        product: populatedProduct
    });
});
// 2. GET ALL PRODUCTS

const getAllProducts = asyncHandler(async (req, res) => {
    const {
        search,
        category,
        status,
        page = 1,
        limit = 10
    } = req.query;

    const pageNumber = Math.max(Number(page) || 1, 1);

    const limitNumber = Math.min(
        Math.max(Number(limit) || 10, 1),
        100
    );

    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    // Search by product name
    if (search && search.trim()) {
        filter.name = {
            $regex: search.trim(),
            $options: "i"
        };
    }

    // Filter by category
    if (category) {
        if (!isValidId(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        filter.category = category;
    }

    // Filter by status
    if (status) {
        if (!["draft", "published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product status"
            });
        }

        filter.status = status;
    }

    const [products, totalProducts] = await Promise.all([
        Product.find(filter)
            .populate("category", "name slug")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNumber),

        Product.countDocuments(filter)
    ]);

    res.status(200).json({
        success: true,
        count: products.length,
        totalProducts,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalProducts / limitNumber),
        products
    });
});

// ============================================
// PRODUCT LIBRARY
// GET /api/v1/admin/product-library
// ============================================

const getProductLibrary = asyncHandler(async (req, res) => {
    const {
        search,
        page = 1,
        limit = 10
    } = req.query;

    const pageNumber = Math.max(Number(page) || 1, 1);

    const limitNumber = Math.min(
        Math.max(Number(limit) || 10, 1),
        100
    );

    const skip = (pageNumber - 1) * limitNumber;

    // Only products having digital files
    const filter = {
        "digitalFiles.0": { $exists: true }
    };

    // Search by product name
    if (search && search.trim()) {
        filter.name = {
            $regex: search.trim(),
            $options: "i"
        };
    }

    const [products, totalProducts] = await Promise.all([
        Product.find(filter)
            .populate("category", "name slug")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNumber),

        Product.countDocuments(filter)
    ]);

    res.status(200).json({
        success: true,
        message: "Product library fetched successfully",
        count: products.length,
        totalProducts,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalProducts / limitNumber),
        products
    });
});

// 3. GET SINGLE PRODUCT

const getProductById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const product = await Product.findById(id)
        .populate("category", "name slug");

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.status(200).json({
        success: true,
        product
    });
});

// 4. UPDATE PRODUCT

const updateProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

const {
    name,
    slug,
    description,
    price,
    category,
    images,
    digitalFiles,
    maxDownloads,
    status
} = req.body;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

   // Update name and slug
if (name !== undefined) {
    if (!name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Product name cannot be empty"
        });
    }

    product.name = name.trim();
}

// Manual slug or auto-generated slug
if (slug !== undefined || name !== undefined) {

    const slugSource = slug !== undefined
        ? slug
        : product.name;

    if (!slugSource.trim()) {
        return res.status(400).json({
            success: false,
            message: "Slug cannot be empty"
        });
    }

    const newSlug = generateSlug(slugSource);

    if (!newSlug) {
        return res.status(400).json({
            success: false,
            message: "Invalid slug"
        });
    }

    // Check duplicate slug excluding current product
    const duplicate = await Product.findOne({
        _id: { $ne: id },
        slug: newSlug
    });

    if (duplicate) {
        return res.status(409).json({
            success: false,
            message: "This slug is already used by another product"
        });
    }

    product.slug = newSlug;
}

    // Update description
    if (description !== undefined) {
        if (!description.trim()) {
            return res.status(400).json({
                success: false,
                message: "Description cannot be empty"
            });
        }

        product.description = description.trim();
    }

    // Update price
    if (price !== undefined) {
        if (
            typeof price !== "number" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Price must be a valid non-negative number"
            });
        }

        product.price = price;
    }

    // Update category
    if (category !== undefined) {
        if (!isValidId(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        const categoryExists = await Category.findById(category);

        if (!categoryExists) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        if (!categoryExists.isActive) {
            return res.status(400).json({
                success: false,
                message: "Cannot assign an inactive category"
            });
        }

        product.category = category;
    }

    // Update images
    if (images !== undefined) {
        if (!Array.isArray(images)) {
            return res.status(400).json({
                success: false,
                message: "Images must be an array"
            });
        }

        product.images = images;
    }

    // Update digital files metadata
if (digitalFiles !== undefined) {
    product.digitalFiles = Array.isArray(digitalFiles)
        ? digitalFiles.map((file) => ({
            storageKey: file.storageKey || file.path,
            originalName: file.originalName || file.fileName,
            mimeType: file.mimeType,
            size: file.size || 0,
        }))
        : [];
}

    // Update download limit
    if (maxDownloads !== undefined) {
        const downloadLimit = Number(maxDownloads);

        if (
            !Number.isInteger(downloadLimit) ||
            downloadLimit < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Maximum downloads must be a positive integer"
            });
        }

        product.maxDownloads = downloadLimit;
    }

    // Update status
    if (status !== undefined) {
        if (!["draft", "published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be draft or published"
            });
        }

        product.status = status;
    }

    await product.save();

    const updatedProduct = await Product.findById(product._id)
        .populate("category", "name slug");

    res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: updatedProduct
    });
});


// ============================================
// 5. UPDATE PRODUCT STATUS

const updateProductStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    if (!["draft", "published"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Status must be draft or published"
        });
    }

    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

if (
    status === "published" &&
    (!Array.isArray(product.digitalFiles) || product.digitalFiles.length === 0)
) {
    return res.status(400).json({
        success: false,
        message: "Upload product files or images before publishing"
    });
}

    product.status = status;
    await product.save();

    res.status(200).json({
        success: true,
        message: `Product ${status} successfully`,
        product
    });
});


// ============================================
// 6. DELETE PRODUCT
// DELETE /api/v1/admin/products/:id
// ============================================

const deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    // Check whether this product exists in previous orders
    const orderedProduct = await Order.findOne({
        "items.product": id
    });

    // Check whether download records exist
    const downloadRecord = await Download.findOne({
        product: id
    });

    if (orderedProduct || downloadRecord) {
        return res.status(400).json({
            success: false,
            message: "This product has purchase/download history and cannot be deleted"
        });
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({
        success: true,
        message: "Product deleted successfully"
    });
});

// Upload Product Images
const uploadProductImages = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please select at least one image",
            });
        }

        const uploadedImages = [];

        for (const file of req.files) {
            const uploaded = await uploadImage(file, "/products");

            uploadedImages.push({
                url: uploaded.url,
                publicId: uploaded.fileId,
                alt: file.originalname,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Images uploaded successfully",
            count: uploadedImages.length,
            images: uploadedImages,
        });

    } catch (error) {
        console.error("Product image upload error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to upload product images",
        });
    }
};

// PRODUCT LIBRARY - PDF PREVIEW

const previewProductFile = asyncHandler(async (req, res) => {
    const { id, fileIndex } = req.params;

    // Validate Product ID
    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    // Validate file index
    const index = Number(fileIndex);

    if (!Number.isInteger(index) || index < 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid file index"
        });
    }

    // Find product
    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    // Check requested file exists
    if (
        !product.digitalFiles ||
        !product.digitalFiles[index]
    ) {
        return res.status(404).json({
            success: false,
            message: "Digital file not found"
        });
    }

    const file = product.digitalFiles[index];

    // Only PDF preview allowed
    if (file.mimeType !== "application/pdf") {
        return res.status(400).json({
            success: false,
            message: "Preview is only available for PDF files"
        });
    }

    // Generate temporary signed URL
    const { data, error } = await supabase.storage
        .from("digital-product-files")
        .createSignedUrl(file.storageKey, 300);

    if (error) {
        throw error;
    }

    res.status(200).json({
        success: true,
        message: "PDF preview URL generated successfully",
        previewUrl: data.signedUrl,
        expiresIn: 300,
        file: {
            name: file.originalName,
            mimeType: file.mimeType,
            size: file.size
        }
    });
});

// PRODUCT LIBRARY - DOWNLOAD ORIGINAL FILE

const downloadProductFile = asyncHandler(async (req, res) => {
    const { id, fileIndex } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const index = Number(fileIndex);

    if (!Number.isInteger(index) || index < 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid file index"
        });
    }

    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    if (
        !product.digitalFiles ||
        !product.digitalFiles[index]
    ) {
        return res.status(404).json({
            success: false,
            message: "Digital file not found"
        });
    }

    const file = product.digitalFiles[index];

    const { data, error } = await supabase.storage
        .from("digital-product-files")
        .createSignedUrl(file.storageKey, 300, {
            download: file.originalName
        });

    if (error) {
        throw error;
    }

    res.status(200).json({
        success: true,
        message: "Download URL generated successfully",
        downloadUrl: data.signedUrl,
        expiresIn: 300,
        file: {
            name: file.originalName,
            mimeType: file.mimeType,
            size: file.size
        }
    });
});

module.exports = {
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
};
