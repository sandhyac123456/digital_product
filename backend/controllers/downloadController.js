const supabase = require("../config/supabase");
const Download = require("../models/Download");
const Order = require("../models/Order");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");

// DOWNLOAD DIGITAL PRODUCT
const downloadProduct = asyncHandler(async (req, res) => {
    const { productId, orderId } = req.params;

    // 1. Validate required IDs
    if (!productId || !orderId) {
        return res.status(400).json({
            success: false,
            message: "Product ID and Order ID are required",
        });
    }


    // 2. Validate MongoDB IDs
    if (
        !/^[0-9a-fA-F]{24}$/.test(productId) ||
        !/^[0-9a-fA-F]{24}$/.test(orderId)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID or order ID",
        });
    }
  

    // 2. Verify order belongs to logged-in user
    const order = await Order.findOne({
        _id: orderId,
        user: req.user._id,
    });

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found",
        });
    }

    // 3. Verify payment is successful
    if (order.paymentStatus !== "paid") {
        return res.status(403).json({
            success: false,
            message: "Payment is not completed",
        });
    }

    // 4. Verify order is completed
    if (order.orderStatus !== "completed") {
        return res.status(403).json({
            success: false,
            message: "Order is not completed",
        });
    }

    // 5. Verify product belongs to this order
    const isProductPurchased = order.items.some(
        (item) => item.product.toString() === productId
    );

    if (!isProductPurchased) {
        return res.status(403).json({
            success: false,
            message: "This product does not belong to this order",
        });
    }

    // 6. Validate download permission
    const downloadAccess = await Download.findOne({
        user: req.user._id,
        product: productId,
        order: orderId,
    });

    if (!downloadAccess) {
        return res.status(403).json({
            success: false,
            message: "Download access not found",
        });
    }

    // 7. Check access revocation
    if (downloadAccess.isRevoked) {
        return res.status(403).json({
            success: false,
            message: "Download access has been revoked",
        });
    }

    // 8. Check download expiry
    if (
        downloadAccess.expiresAt &&
        downloadAccess.expiresAt < new Date()
    ) {
        return res.status(403).json({
            success: false,
            message: "Download access has expired",
        });
    }

    // 9. Check download limit
    if (
        downloadAccess.totalDownloads >=
        downloadAccess.maxDownloads
    ) {
        return res.status(403).json({
            success: false,
            message: "Maximum download limit reached",
        });
    }

    // 10. Find product
    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
        return res.status(404).json({
            success: false,
            message: "Product not found or inactive",
        });
    }

    // 11. Find digital files
    if (
        !product.digitalFiles ||
        product.digitalFiles.length === 0
    ) {
        return res.status(404).json({
            success: false,
            message: "No digital files available for this product",
        });
    }

    // 12. Generate temporary signed download URLs
    const signedFiles = [];

    for (const file of product.digitalFiles) {
        const { data, error } = await supabase.storage
            .from("digital-product-files")
            .createSignedUrl(file.storageKey, 60);

        if (error || !data?.signedUrl) {
            throw new Error("Failed to generate download link");
        }

        signedFiles.push({
            fileName: file.originalName,
            mimeType: file.mimeType,
            size: file.size,
            downloadUrl: data.signedUrl,
        });
    }

    // 13. Atomically increment download count
    const updatedDownload = await Download.findOneAndUpdate(
        {
            _id: downloadAccess._id,
            isRevoked: false,

            // Download limit validation at database level
            $expr: {
                $lt: [
                    "$totalDownloads",
                    "$maxDownloads",
                ],
            },

            // Expiry validation at database level
            $or: [
                { expiresAt: null },
                { expiresAt: { $gt: new Date() } },
            ],
        },
        {
            $inc: {
                totalDownloads: 1,
            },
            $set: {
                lastDownloadedAt: new Date(),
            },
        },
        {
            new: true,
        }
    );

    if (!updatedDownload) {
        return res.status(403).json({
            success: false,
            message: "Download limit reached or access expired",
        });
    }

    // 14. Send download response
    return res.status(200).json({
        success: true,
        message: "Download links generated successfully",

        data: {
            productId: product._id,
            productName: product.name,

            files: signedFiles,

            totalDownloads: updatedDownload.totalDownloads,

            downloadsRemaining:
                updatedDownload.maxDownloads -
                updatedDownload.totalDownloads,
        },
    });
});

// GET MY DOWNLOADS
const getMyDownloads = asyncHandler(async (req, res) => {
    const downloads = await Download.find({
        user: req.user._id,
    })
        .populate("product", "name description images price")
        .populate("order", "paymentStatus orderStatus")
        .sort({ createdAt: -1 });

    const formattedDownloads = downloads.map((download) => ({
        _id: download._id,
        product: download.product,
        order: download.order,
        totalDownloads: download.totalDownloads,
        maxDownloads: download.maxDownloads,
        downloadsRemaining: Math.max(
            0,
            download.maxDownloads - download.totalDownloads
        ),
        isRevoked: download.isRevoked,
        expiresAt: download.expiresAt,
        lastDownloadedAt: download.lastDownloadedAt,
        isExpired:
            download.expiresAt &&
            download.expiresAt < new Date(),
        isAvailable:
            !download.isRevoked &&
            download.totalDownloads < download.maxDownloads &&
            (!download.expiresAt ||
                download.expiresAt > new Date()),
    }));

    res.status(200).json({
        success: true,
        total: formattedDownloads.length,
        downloads: formattedDownloads,
    });
});

module.exports = {
    downloadProduct,getMyDownloads
};