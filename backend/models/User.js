const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            trim: true,
            default: ""
        },

        // Normal email-password authentication
        password: {
            type: String,
            minlength: 8,
            select: false
        },

        // Google authentication
        googleId: {
            type: String,
            unique: true,
            sparse: true
        },

     roles: {
    type: [{
        type: String,
        enum: ["customer", "seller", "admin"]
    }],
    default: ["customer"]
},

        isActive: {
            type: Boolean,
            default: true
        },

        isEmailVerified: {
            type: Boolean,
            default: false
        },

        resetPasswordOtp: {
            type: String,
            select: false
        },

        resetPasswordOtpExpires: {
            type: Date,
            select: false
        },

        resetPasswordOtpVerified: {
            type: Boolean,
            default: false,
            select: false
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;