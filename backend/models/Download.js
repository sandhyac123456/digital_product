
const mongoose = require("mongoose");

const downloadSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true
        },

        totalDownloads: {
            type: Number,
            default: 0,
            min: 0
        },

        maxDownloads: {
            type: Number,
            required: true,
            min: 1
        },

        expiresAt: {
            type: Date,
            default: null
        },

        isRevoked: {
            type: Boolean,
            default: false
        },

        revokedAt: {
            type: Date,
            default: null
        },

        lastDownloadedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

downloadSchema.index({ user: 1, product: 1, order: 1 });

const Download = mongoose.model("Download", downloadSchema);

module.exports = Download;
