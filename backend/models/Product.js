
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        description: {
            type: String,
            required: [true, "Product description is required"],
            trim: true
        },

        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: 0
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },

                store: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Store",
            default: null
        },

        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        images: [
            {
                url: {
                    type: String,
                    required: true
                },
                publicId: {
                    type: String,
                    default: ""
                },
                alt: {
                    type: String,
                    default: ""
                }
            }
        ],

        digitalFiles: [
    {
        storageKey: {
            type: String,
            required: true
        },
        originalName: {
            type: String,
            required: true
        },
        mimeType: {
            type: String,
            required: true
        },
        size: {
            type: Number,
            default: 0
        }
    }
],

        maxDownloads: {
            type: Number,
            default: 5,
            min: 1
        },

        status: {
            type: String,
            enum: ["draft", "published"],
            default: "draft"
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

productSchema.index({ store: 1, createdAt: -1 });
productSchema.index({ seller: 1, createdAt: -1 });
productSchema.index({ store: 1, status: 1, isActive: 1 });

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
