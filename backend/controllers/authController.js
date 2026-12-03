
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const asyncHandler = require("../utils/asyncHandler");
const sendEmail = require("../utils/sendEmail");

// ================= COOKIE CONFIGURATION =================

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
};

// ================= GENERATE JWT =================

const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d"
        }
    );
};

// ================= REGISTER =================

const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Name, email and password are required"
        });
    }

    if (!name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Name cannot be empty"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters long"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "User with this email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    roles: ["customer"]
});

    const token = generateToken(user._id);

    res.cookie("token", token, cookieOptions);

    res.status(201).json({
        success: true,
        message: "Registration successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            roles: user.roles
        }
    });
});

// ================= LOGIN =================

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    }).select("+password");

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    if (!user.isActive) {
        return res.status(403).json({
            success: false,
            message: "Your account has been disabled"
        });
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const token = generateToken(user._id);

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            roles: user.roles
        }
    });
});

// ================= GET CURRENT USER =================

const getMe = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            phone: req.user.phone || "",
            roles: req.user.roles,
            isEmailVerified: req.user.isEmailVerified
        }
    });
});

// ================= UPDATE PROFILE =================

const updateProfile = asyncHandler(async (req, res) => {
    const { name, phone } = req.body;

    // Validate name
    if (name !== undefined && !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Name cannot be empty"
        });
    }

    // Validate phone (optional)
    if (phone !== undefined && phone.trim() !== "") {
        const phoneRegex = /^\+?[0-9]{7,15}$/;

        if (!phoneRegex.test(phone.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number"
            });
        }
    }

    // Update only allowed fields
    if (name !== undefined) {
        req.user.name = name.trim();
    }

    if (phone !== undefined) {
        req.user.phone = phone.trim();
    }

    await req.user.save();

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            phone: req.user.phone,
            roles: req.user.roles,
            isEmailVerified: req.user.isEmailVerified
        }
    });
});

// ================= LOGOUT =================

const logout = asyncHandler(async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    res.status(200).json({
        success: true,
        message: "Logout successful"
    });
});

// ================= FORGOT PASSWORD =================

const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    });

    // Same response for existing and non-existing email
    if (!user) {
        return res.status(200).json({
            success: true,
            message: "If this email exists, an OTP has been sent."
        });
    }

    // Generate 6 digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Hash OTP before storing
    const hashedOtp = await bcrypt.hash(otp, 10);

    // OTP expires in 10 minutes
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    user.resetPasswordOtp = hashedOtp;
    user.resetPasswordOtpExpires = otpExpiry;
    user.resetPasswordOtpVerified = false;

    await user.save();

    // Send OTP Email using utils/sendEmail.js
    await sendEmail({
        to: user.email,
        subject: "Password Reset OTP",
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px;">
                <h2>Password Reset Request</h2>

                <p>Hello ${user.name},</p>

                <p>Your password reset OTP is:</p>

                <h1 style="letter-spacing: 8px; color: #4f46e5;">
                    ${otp}
                </h1>

                <p>This OTP is valid for <strong>10 minutes</strong>.</p>

                <p>If you did not request a password reset, please ignore this email.</p>

                <p>Regards,<br/>DigitalStore Team</p>
            </div>
        `
    });

    res.status(200).json({
        success: true,
        message: "OTP sent successfully to your email"
    });
});

// ================= VERIFY RESET OTP =================

const verifyResetOtp = asyncHandler(async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return res.status(400).json({
            success: false,
            message: "Email and OTP are required"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    }).select(
        "+resetPasswordOtp +resetPasswordOtpExpires +resetPasswordOtpVerified"
    );

    if (!user || !user.resetPasswordOtp) {
        return res.status(400).json({
            success: false,
            message: "Invalid or expired OTP"
        });
    }

    // Check OTP expiry
    if (
        !user.resetPasswordOtpExpires ||
        user.resetPasswordOtpExpires < new Date()
    ) {
        user.resetPasswordOtp = undefined;
        user.resetPasswordOtpExpires = undefined;
        user.resetPasswordOtpVerified = false;

        await user.save();

        return res.status(400).json({
            success: false,
            message: "OTP has expired. Please request a new OTP."
        });
    }

    // Compare hashed OTP
    const isOtpValid = await bcrypt.compare(
        otp.toString(),
        user.resetPasswordOtp
    );

    if (!isOtpValid) {
        return res.status(400).json({
            success: false,
            message: "Invalid OTP"
        });
    }

    user.resetPasswordOtpVerified = true;

    await user.save();

    res.status(200).json({
        success: true,
        message: "OTP verified successfully"
    });
});

// ================= RESET PASSWORD =================

const resetPassword = asyncHandler(async (req, res) => {
    const { email, newPassword, confirmPassword } = req.body;

    if (!email || !newPassword || !confirmPassword) {
        return res.status(400).json({
            success: false,
            message: "Email, new password and confirm password are required"
        });
    }

    if (newPassword.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters long"
        });
    }

    if (newPassword !== confirmPassword) {
        return res.status(400).json({
            success: false,
            message: "Passwords do not match"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    }).select(
        "+resetPasswordOtp +resetPasswordOtpExpires +resetPasswordOtpVerified +password"
    );

    if (!user) {
        return res.status(400).json({
            success: false,
            message: "Invalid password reset request"
        });
    }

    // OTP must be verified first
    if (!user.resetPasswordOtpVerified) {
        return res.status(403).json({
            success: false,
            message: "Please verify OTP first"
        });
    }

    // Check expiry again
    if (
        !user.resetPasswordOtpExpires ||
        user.resetPasswordOtpExpires < new Date()
    ) {
        return res.status(400).json({
            success: false,
            message: "OTP expired. Please request a new OTP."
        });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    // Clear OTP data
    user.resetPasswordOtp = undefined;
    user.resetPasswordOtpExpires = undefined;
    user.resetPasswordOtpVerified = false;

    await user.save();

    res.status(200).json({
        success: true,
        message: "Password reset successful. Please login with your new password."
    });
});

// ================= EXPORT =================

module.exports = {
    register,
    login,
    getMe,
    updateProfile,
    logout,
    forgotPassword,
    verifyResetOtp,
    resetPassword
};

