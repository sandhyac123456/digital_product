
const mongoose = require("mongoose");

const storeSchema = new mongoose.Schema(
    {
        // Store Owner
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Store owner is required"],
            unique: true
        },

        // Store Basic Details
        storeName: {
            type: String,
            required: [true, "Store name is required"],
            trim: true,
            minlength: [3, "Store name must be at least 3 characters"]
        },

        slug: {
            type: String,
            required: [true, "Store slug is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            maxlength: [1000, "Description cannot exceed 1000 characters"],
            default: ""
        },

        // Contact Details
        contactEmail: {
            type: String,
            trim: true,
            lowercase: true,
            default: ""
        },

        contactPhone: {
            type: String,
            trim: true,
            default: ""
        },

        // Store Logo
        logo: {
            url: {
                type: String,
                default: ""
            },
            publicId: {
                type: String,
                default: ""
            }
        },

        // Store Banner
        banner: {
            url: {
                type: String,
                default: ""
            },
            publicId: {
                type: String,
                default: ""
            }
        },

        // Admin Approval Status
        status: {
            type: String,
            enum: ["pending", "active", "rejected", "suspended"],
            default: "pending"
        },

        // Store Active / Inactive
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Indexes
storeSchema.index({ owner: 1 });
storeSchema.index({ slug: 1 });
storeSchema.index({ status: 1, isActive: 1 });

const Store = mongoose.model("Store", storeSchema);

module.exports = Store;
