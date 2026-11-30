const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getMe,
    updateProfile,
    logout,
    forgotPassword,
    verifyResetOtp,
    resetPassword
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Existing routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, getMe);

// Profile routes
router.put("/update-profile", protect, updateProfile);

// Password reset routes
router.post("/forgot-password", forgotPassword);
router.post("/verify-reset-otp", verifyResetOtp);
router.post("/reset-password", resetPassword);

module.exports = router;