
const Order = require("../models/Order");
const Product = require("../models/Product");
const Category = require("../models/Category");
const asyncHandler = require("../utils/asyncHandler");
const Store = require("../models/Store");
const User = require("../models/User");

// ======================================
// CREATE CUSTOMER ORDER
// ======================================
const createOrder = asyncHandler(async (req, res) => {
    const { items } = req.body;

    // Validate items array
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide at least one product."
        });
    }

    // Validate incoming items
    for (const item of items) {
        if (!item.product || !item.quantity) {
            return res.status(400).json({
                success: false,
                message: "Product ID and quantity are required."
            });
        }

        // Validate Product ID
        if (!/^[0-9a-fA-F]{24}$/.test(item.product.toString())) {
            return res.status(400).json({
                success: false,
                message: `Invalid product ID: ${item.product}`
            });
        }

        // Validate quantity
        if (!Number.isInteger(item.quantity) || item.quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer."
            });
        }
    }

    // Combine duplicate products
    const productMap = new Map();

    for (const item of items) {
        const productId = item.product.toString();

        if (productMap.has(productId)) {
            productMap.set(
                productId,
                productMap.get(productId) + item.quantity
            );
        } else {
            productMap.set(productId, item.quantity);
        }
    }

    const orderItems = [];
    let totalAmount = 0;

    // Fetch and validate every product from DB
    for (const [productId, quantity] of productMap.entries()) {
        const product = await Product.findById(productId);

        // Check product existence
        if (!product) {
            return res.status(404).json({
                success: false,
                message: `Product not found: ${productId}`
            });
        }

        // Check seller and store linkage
        if (!product.seller || !product.store) {
            return res.status(400).json({
                success: false,
                message: `${product.name} does not have a valid seller or store.`
            });
        }

        // Validate Store existence
        const store = await Store.findById(product.store);

        if (!store) {
            return res.status(404).json({
                success: false,
                message: `${product.name} store not found.`
            });
        }

        // Validate Store status
        if (store.status !== "active" || store.isActive !== true) {
            return res.status(400).json({
                success: false,
                message: `${product.name} store is currently unavailable.`
            });
        }

        // Verify Store owner and Product seller
        if (store.owner.toString() !== product.seller.toString()) {
            return res.status(400).json({
                success: false,
                message: `${product.name} seller-store mismatch.`
            });
        }

        // Validate Seller existence
        const seller = await User.findById(product.seller);

        if (!seller) {
            return res.status(404).json({
                success: false,
                message: `${product.name} seller not found.`
            });
        }

        // Validate Seller role and active status
        if (seller.role !== "seller" || seller.isActive !== true) {
            return res.status(400).json({
                success: false,
                message: `${product.name} seller account is currently unavailable.`
            });
        }

        // Check product availability
        if (product.status !== "published" || product.isActive !== true) {
            return res.status(400).json({
                success: false,
                message: `${product.name} is not available for purchase.`
            });
        }

        // Check category status
        const category = await Category.findById(product.category);

        if (!category || category.isActive !== true) {
            return res.status(400).json({
                success: false,
                message: `${product.name} category is currently unavailable.`
            });
        }

        // Calculate price using DB price
        const itemTotal = product.price * quantity;

        totalAmount += itemTotal;

        // Prepare order item snapshot
        orderItems.push({
            product: product._id,
            name: product.name,
            price: product.price,
            quantity
        });
    }

    // Create order
    const order = await Order.create({
        user: req.user._id,
        items: orderItems,
        totalAmount,
        currency: "INR",
        orderStatus: "pending",
        paymentStatus: "pending"
    });

    // Send response
    res.status(201).json({
        success: true,
        message: "Order created successfully.",
        order
    });
});

// ======================================
// GET MY ORDERS
// ======================================
const getMyOrders = asyncHandler(async (req, res) => {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    const [orders, totalOrders] = await Promise.all([
        Order.find({ user: req.user._id })
            .populate("items.product", "name slug images")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Order.countDocuments({ user: req.user._id })
    ]);

    res.status(200).json({
        success: true,
        totalOrders,
        currentPage: page,
        totalPages: Math.ceil(totalOrders / limit),
        orders
    });
});


// ======================================
// GET MY SINGLE ORDER
// ======================================
const getMyOrderById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID."
        });
    }

    const order = await Order.findOne({
        _id: id,
        user: req.user._id
    }).populate("items.product", "name slug images");

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found."
        });
    }

    res.status(200).json({
        success: true,
        order
    });
});


// ======================================
// CANCEL MY ORDER
// ======================================
const cancelMyOrder = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID."
        });
    }

    const order = await Order.findOne({
        _id: id,
        user: req.user._id
    });

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found."
        });
    }

    if (order.orderStatus === "cancelled") {
        return res.status(400).json({
            success: false,
            message: "Order is already cancelled."
        });
    }

    if (order.paymentStatus === "paid") {
        return res.status(400).json({
            success: false,
            message: "Paid order cannot be cancelled directly. Refund is required."
        });
    }

    order.orderStatus = "cancelled";

    await order.save();

    res.status(200).json({
        success: true,
        message: "Order cancelled successfully.",
        order
    });
});


module.exports = {
    createOrder,
    getMyOrders,
    getMyOrderById,
    cancelMyOrder
};
