
const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");
const Download = require("../models/Download");
const asyncHandler = require("../utils/asyncHandler");
const uploadImage = require("../utils/uploadImage");
const supabase = require("../config/supabase");
const Store = require("../models/Store");
 const crypto = require("crypto");
const path = require("path");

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

// ================= SELLER CREATE PRODUCT =================

const createSellerProduct = asyncHandler(async (req, res) => {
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

    // 1. Basic validation
    if (
        !name ||
        typeof name !== "string" ||
        !name.trim() ||
        !description ||
        typeof description !== "string" ||
        !description.trim() ||
        price === undefined ||
        !category
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, description, price and category are required"
        });
    }

    // 2. Validate price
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

    // 3. Validate category ID
    if (!isValidId(category)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    // 4. Find seller's store
    const store = await Store.findOne({
        owner: req.user._id
    });

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "You don't have a store"
        });
    }

    // 5. Store approval check
    if (store.status !== "active" || !store.isActive) {
        return res.status(403).json({
            success: false,
            message: "Your store is not active. Product creation is not allowed."
        });
    }

    // 6. Category check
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

    // 7. Generate slug
    const slug = generateSlug(name);

    if (!slug) {
        return res.status(400).json({
            success: false,
            message: "Invalid product name"
        });
    }

    // 8. Duplicate slug check
    const existingProduct = await Product.findOne({ slug });

    if (existingProduct) {
        return res.status(409).json({
            success: false,
            message: "A product with this name already exists"
        });
    }

    // 9. Product status validation
    const productStatus = status || "draft";

    if (!["draft", "published"].includes(productStatus)) {
        return res.status(400).json({
            success: false,
            message: "Status must be draft or published"
        });
    }

    // 10. Download limit validation
    const downloadLimit =
        maxDownloads === undefined ? 5 : Number(maxDownloads);

    if (
        !Number.isInteger(downloadLimit) ||
        downloadLimit < 1
    ) {
        return res.status(400).json({
            success: false,
            message: "Maximum downloads must be a positive integer"
        });
    }

    // 11. Normalize digital files
    const normalizedDigitalFiles = Array.isArray(digitalFiles)
        ? digitalFiles.map((file) => ({
            storageKey: file.storageKey || file.path,
            originalName: file.originalName || file.fileName,
            mimeType: file.mimeType,
            size: file.size || 0
        }))
        : [];

    // 12. Published product must have digital files
    if (
        productStatus === "published" &&
        normalizedDigitalFiles.length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Upload product files before publishing"
        });
    }

    // 13. Create seller product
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
        isActive: true,

        // Assigned by backend – never trust client
        seller: req.user._id,
        store: store._id
    });

    // 14. Populate response
    const populatedProduct = await Product.findById(product._id)
        .populate("category", "name slug")
        .populate("store", "storeName slug")
        .populate("seller", "name email");

    res.status(201).json({
        success: true,
        message: "Seller product created successfully",
        product: populatedProduct
    });
});

// ================= SELLER GET MY PRODUCTS =================

const getMySellerProducts = asyncHandler(async (req, res) => {

    // 1. Pagination
    const page = Math.max(1, Number(req.query.page) || 1);

    const limit = Math.min(
        50,
        Math.max(1, Number(req.query.limit) || 10)
    );

    const skip = (page - 1) * limit;

    // 2. Query Parameters
    const { status, search, category, sort } = req.query;

    // 3. Validate Status
    if (status && !["draft", "published"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product status"
        });
    }

    // 4. Validate Sort
    const allowedSortOptions = [
        "newest",
        "oldest",
        "price_asc",
        "price_desc"
    ];

    if (sort && !allowedSortOptions.includes(sort)) {
        return res.status(400).json({
            success: false,
            message: "Invalid sort option",
            allowedSortOptions
        });
    }

    // 5. Build Filter
    const filter = {
        seller: req.user._id,
        isActive: true
    };

    // Status Filter
    if (status) {
        filter.status = status;
    }

    // Search Filter
    if (search && search.trim()) {
        filter.name = {
            $regex: search.trim(),
            $options: "i"
        };
    }

    // Category Filter
if (category) {
    if (!isValidId(category)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    filter.category = category;
}

    // 6. Sorting
    let sortOption = { createdAt: -1 };

    switch (sort) {
        case "newest":
            sortOption = { createdAt: -1 };
            break;

        case "oldest":
            sortOption = { createdAt: 1 };
            break;

        case "price_asc":
            sortOption = { price: 1 };
            break;

        case "price_desc":
            sortOption = { price: -1 };
            break;

        default:
            sortOption = { createdAt: -1 };
    }

    // 7. Total Products Count
    const totalProducts = await Product.countDocuments(filter);

    // 8. Fetch Seller Products
    const products = await Product.find(filter)
        .populate("category", "name slug")
        .populate("store", "storeName slug")
        .sort(sortOption)
        .skip(skip)
        .limit(limit);

    // 9. Pagination Calculation
    const totalPages = Math.ceil(totalProducts / limit);

    // 10. Response
    res.status(200).json({
        success: true,
        message: "Seller products fetched successfully",

        filters: {
            search: search || null,
            category: category || null,
            status: status || null,
            sort: sort || "newest"
        },

        pagination: {
            currentPage: page,
            limit,
            totalProducts,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1
        },

        products
    });
});

// ================= SELLER UPDATE PRODUCT =================

const updateSellerProduct = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // 1. Validate Product ID
    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    // 2. Find product belonging to logged-in seller
    const product = await Product.findOne({
        _id: id,
        seller: req.user._id
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found or you are not authorized to update it"
        });
    }

    // 3. Extract fields
    const {
        name,
        description,
        price,
        category,
        maxDownloads,
        status
    } = req.body;

    // 4. Name validation
    if (name !== undefined) {
        if (
            typeof name !== "string" ||
            !name.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Product name cannot be empty"
            });
        }

        product.name = name.trim();

        // Generate new slug if name changes
        const newSlug = generateSlug(name);

        if (!newSlug) {
            return res.status(400).json({
                success: false,
                message: "Invalid product name"
            });
        }

        // Check duplicate slug
        const existingSlug = await Product.findOne({
            slug: newSlug,
            _id: { $ne: product._id }
        });

        if (existingSlug) {
            return res.status(409).json({
                success: false,
                message: "A product with this name already exists"
            });
        }

        product.slug = newSlug;
    }

    // 5. Description validation
    if (description !== undefined) {
        if (
            typeof description !== "string" ||
            !description.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Description cannot be empty"
            });
        }

        product.description = description.trim();
    }

    // 6. Price validation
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

    // 7. Category validation
    if (category !== undefined) {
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
                message: "Cannot use an inactive category"
            });
        }

        product.category = category;
    }

    // 8. Download limit validation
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

    // 9. Status validation
if (status !== undefined) {

    if (!["draft", "published"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Status must be draft or published"
        });
    }

    product.status = status;
}

// 10. Validate published product requirements
if (product.status === "published") {

    // Digital files required
    if (!product.digitalFiles || product.digitalFiles.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Upload product files before publishing"
        });
    }

    // Store must be active
    const store = await Store.findOne({
        _id: product.store,
        owner: req.user._id,
        status: "active",
        isActive: true
    });

    if (!store) {
        return res.status(400).json({
            success: false,
            message: "Your store is not active"
        });
    }

    // Category must be active
    const category = await Category.findOne({
        _id: product.category,
        isActive: true
    });

    if (!category) {
        return res.status(400).json({
            success: false,
            message: "Product category is inactive"
        });
    }
}

    // 10. Save changes
    await product.save();

    // 11. Populate response
    const updatedProduct = await Product.findById(product._id)
        .populate("category", "name slug")
        .populate("store", "storeName slug")
        .populate("seller", "name email");

    // 12. Response
    res.status(200).json({
        success: true,
        message: "Seller product updated successfully",
        product: updatedProduct
    });
});

// ================= SELLER DELETE PRODUCT =================

const deleteSellerProduct = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // 1. Validate Product ID
    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    // 2. Find product belonging to logged-in seller
    const product = await Product.findOne({
        _id: id,
        seller: req.user._id
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found or you are not authorized to delete it"
        });
    }

    // 3. Soft delete
    product.isActive = false;

    await product.save();

    // 4. Response
    res.status(200).json({
        success: true,
        message: "Product removed from your store successfully"
    });
});

const updateSellerProductStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    // 1. Validate Product ID
    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    // 2. Validate status
    if (!["draft", "published"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Status must be draft or published"
        });
    }

    // 3. Find seller's own product
    const product = await Product.findOne({
        _id: id,
        seller: req.user._id
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    // 4. Check if product is active
    if (!product.isActive) {
        return res.status(400).json({
            success: false,
            message: "Inactive product cannot be published"
        });
    }

    // 5. If publishing, validate required fields
    if (status === "published") {

        // Digital files required
        if (!product.digitalFiles || product.digitalFiles.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Upload digital files before publishing the product"
            });
        }

        // Check active store
        const store = await Store.findOne({
            _id: product.store,
            owner: req.user._id,
            status: "active",
            isActive: true
        });

        if (!store) {
            return res.status(400).json({
                success: false,
                message: "Your store is not active"
            });
        }

        // Check active category
        const category = await Category.findOne({
            _id: product.category,
            isActive: true
        });

        if (!category) {
            return res.status(400).json({
                success: false,
                message: "Product category is inactive"
            });
        }
    }

    // 6. Update status
    product.status = status;
    await product.save();

    // 7. Populate response
    await product.populate([
        { path: "category", select: "name slug" },
        { path: "store", select: "storeName slug" }
    ]);

    res.status(200).json({
        success: true,
        message: `Product status updated to ${status}`,
        product
    });
});

// ================= SELLER UPLOAD DIGITAL FILE =================

const uploadSellerDigitalFile = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // 1. Validate Product ID
    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    // 2. Check file
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please upload a file"
        });
    }

    // 3. Find product owned by seller
    const product = await Product.findOne({
        _id: id,
        seller: req.user._id
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    // 4. Check product active
    if (!product.isActive) {
        return res.status(400).json({
            success: false,
            message: "Inactive product cannot accept files"
        });
    }

    //  5. logic will upload file to Supabase
const bucketName = "digital-product-files";

const fileExtension = path.extname(req.file.originalname);

const storageKey = `${req.user._id}/${product._id}/${crypto.randomUUID()}${fileExtension}`;

const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(storageKey, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false
    });

if (error) {
    return res.status(500).json({
        success: false,
        message: "Failed to upload file to storage",
        error: error.message
    });
}
// 6. 
product.digitalFiles.push({
    storageKey: data.path,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size
});

await product.save();

return res.status(200).json({
    success: true,
    message: "Digital file uploaded successfully",
    file: {
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        storageKey: data.path
    }
});

});

// ================= REMOVE SELLER DIGITAL FILE =================

const removeSellerDigitalFile = asyncHandler(async (req, res) =>    {
    const { id, fileId } = req.params;

    // 1. Validate Product ID
    if (!isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    // 2. Validate File ID
    if (!isValidId(fileId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid file ID"
        });
    }

    // 3. Find product owned by seller
    const product = await Product.findOne({
        _id: id,
        seller: req.user._id
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    // 4. Find digital file inside product
    const digitalFile = product.digitalFiles.id(fileId);

    if (!digitalFile) {
        return res.status(404).json({
            success: false,
            message: "Digital file not found"
        });
    }

   // 5. Delete actual file from Supabase Storage
const { error: storageError } = await supabase.storage
    .from("digital-product-files")
    .remove([digitalFile.storageKey]);

if (storageError) {
    return res.status(500).json({
        success: false,
        message: "Failed to delete file from storage",
        error: storageError.message
    });
}

// 6. Remove file metadata from MongoDB
product.digitalFiles.pull(fileId);

await product.save();

return res.status(200).json({
    success: true,
    message: "Digital file removed successfully",
    removedFile: {
        fileId,
        originalName: digitalFile.originalName
    }
});
});

const getSellerDashboardStats = asyncHandler(async (req, res) =>    
{
    const sellerId = req.user._id;

    // 1. Total Active Products
    const totalProducts = await Product.countDocuments({
        seller: sellerId,
        isActive: true
    });

    // 2. Published Products
    const publishedProducts = await Product.countDocuments({
        seller: sellerId,
        isActive: true,
        status: "published"
    });

    // 3. Draft Products
    const draftProducts = await Product.countDocuments({
        seller: sellerId,
        isActive: true,
        status: "draft"
    });
// 4. Seller Sales Statistics
const salesStats = await Order.aggregate([
    // Only successful payments
    {
        $match: {
            paymentStatus: "paid"
        }
    },

    // Break order into individual items
    {
        $unwind: "$items"
    },

    // Find product details for every order item
    {
        $lookup: {
            from: "products",
            localField: "items.product",
            foreignField: "_id",
            as: "productDetails"
        }
    },

    {
        $unwind: "$productDetails"
    },

    // Only current seller's products
    {
        $match: {
            "productDetails.seller": sellerId
        }
    },

    // Calculate sales for each order
    {
        $group: {
            _id: "$_id",

            orderAmount: {
                $sum: {
                    $multiply: [
                        "$items.price",
                        "$items.quantity"
                    ]
                }
            },

            totalUnits: {
                $sum: "$items.quantity"
            }
        }
    },

    // Final seller statistics
    {
        $group: {
            _id: null,

            totalOrders: {
                $sum: 1
            },

            totalUnitsSold: {
                $sum: "$totalUnits"
            },

            totalSales: {
                $sum: "$orderAmount"
            }
        }
    }
]);
   // 5. Extract Sales Statistics
const sales = salesStats[0] || {
    totalOrders: 0,
    totalUnitsSold: 0,
    totalSales: 0
};

// 6. Final Response
res.status(200).json({
    success: true,
    message: "Seller dashboard statistics fetched successfully",

    statistics: {
        // Product Statistics
        totalProducts,
        publishedProducts,
        draftProducts,

        // Sales Statistics
        totalOrders: sales.totalOrders,
        totalUnitsSold: sales.totalUnitsSold,
        totalSales: sales.totalSales
    }
});
});


const getSellerRecentOrders = async (req, res) => {
    try {
        const sellerId = req.user._id;

        // 1. Pagination
        const page = Math.max(1, Number(req.query.page) || 1);

        const limit = Math.min(
            50,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const skip = (page - 1) * limit;

        // 2. Filter parameters
        const status = req.query.status || "all";
        const search = req.query.search?.trim() || "";

        // 3. Find all seller products
        // Include inactive products too for order history
        const sellerProducts = await Product.find({
            seller: sellerId
        }).select("_id");

        const productIds = sellerProducts.map(
            product => product._id
        );

        // 4. Seller has no products
        if (productIds.length === 0) {
            return res.status(200).json({
                success: true,
                message: "Seller orders fetched successfully",
                totalOrders: 0,
                pagination: {
                    currentPage: page,
                    limit,
                    totalOrders: 0,
                    totalPages: 0,
                    hasNextPage: false,
                    hasPrevPage: false
                },
                orders: []
            });
        }

        // 5. Base filter
        const filter = {
            "items.product": {
                $in: productIds
            }
        };

        // 6. Status filter
        if (status === "completed") {
            filter.paymentStatus = "paid";
        }

        if (status === "pending") {
            filter.paymentStatus = "pending";
        }

        if (status === "refunded") {
            filter.paymentStatus = "refunded";
        }

        // 7. Count matching orders
        const totalOrders = await Order.countDocuments(filter);

        // 8. Fetch orders
        const orders = await Order.find(filter)
            .populate("user", "name email")
            .populate("items.product", "name seller price")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        // 9. Prepare seller-specific order data
        const sellerOrders = orders.map(order => {

            const sellerItems = order.items.filter(item => {
                return (
                    item.product &&
                    item.product.seller &&
                    item.product.seller.toString() ===
                    sellerId.toString()
                );
            });

            const sellerAmount = sellerItems.reduce(
                (total, item) =>
                    total + item.price * item.quantity,
                0
            );

            const sellerUnits = sellerItems.reduce(
                (total, item) =>
                    total + item.quantity,
                0
        );

            return {
                orderId: order._id,

                buyer: order.user
                    ? {
                        _id: order.user._id,
                        name: order.user.name,
                        email: order.user.email
                    }
                    : null,

                products: sellerItems.map(item => ({
                    productId: item.product._id,
                    productName: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    subtotal: item.price * item.quantity
                })),

                totalItems: sellerUnits,
                sellerAmount,

                paymentStatus: order.paymentStatus,
                orderStatus: order.orderStatus,

                createdAt: order.createdAt
            };
        });

        // 10. Search
        let finalOrders = sellerOrders;

        if (search) {
            const searchLower = search.toLowerCase();

            finalOrders = sellerOrders.filter(order => {

                const orderId = order.orderId
                    .toString()
                    .toLowerCase();

                const buyerName = order.buyer?.name
                    ?.toLowerCase() || "";

                const buyerEmail = order.buyer?.email
                    ?.toLowerCase() || "";

                const productNames = order.products
                    .map(product =>
                        product.productName.toLowerCase()
                    )
                    .join(" ");

                return (
                    orderId.includes(searchLower) ||
                    buyerName.includes(searchLower) ||
                    buyerEmail.includes(searchLower) ||
                    productNames.includes(searchLower)
                );
            });
        }

        // 11. Pagination calculations
        const totalPages = Math.ceil(totalOrders / limit);

        // 12. Response
        return res.status(200).json({
            success: true,
            message: "Seller orders fetched successfully",

            totalOrders: finalOrders.length,

            pagination: {
                currentPage: page,
                limit,
                totalOrders,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },

            orders: finalOrders
        });

    } catch (error) {
        console.error("Seller Recent Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch seller orders",
            error: error.message
        });
    }
};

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

// PRODUCT LIBRARY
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
    createSellerProduct,
    getMySellerProducts,
    updateSellerProduct,
    deleteSellerProduct,
    updateSellerProductStatus,
    getSellerDashboardStats,
    getAllProducts,
    getProductById,
    updateProduct,
    updateProductStatus,
    uploadSellerDigitalFile,
    removeSellerDigitalFile,
    getSellerRecentOrders,
    deleteProduct,
    uploadProductImages,
      getProductLibrary,
      previewProductFile,
      downloadProductFile
};
