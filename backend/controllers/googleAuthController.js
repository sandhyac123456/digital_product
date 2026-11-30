const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ==========================================
// COOKIE CONFIGURATION
// ==========================================

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
};

// ==========================================
// GENERATE JWT
// ==========================================

const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d"
        }
    );
};

// ==========================================
// GOOGLE LOGIN
// ==========================================

const googleLogin = asyncHandler(async (req, res) => {
    const { token } = req.body;

    if (!token) {
        return res.status(400).json({
            success: false,
            message: "Google token is required"
        });
    }

    // 1. Verify Google ID Token
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    const {
        sub: googleId,
        email,
        name,
        email_verified
    } = payload;

    // 2. Validate Google email
    if (!email || !email_verified) {
        return res.status(401).json({
            success: false,
            message: "Google email is not verified"
        });
    }

    const normalizedEmail = email.toLowerCase();

    // 3. Find user by Google ID first
    let user = await User.findOne({ googleId });

    // 4. If not found, check email
    if (!user) {
        user = await User.findOne({
            email: normalizedEmail
        });
    }

    // 5. Create new user if not exists
    if (!user) {
        user = await User.create({
            name,
            email: normalizedEmail,
            googleId,
            isEmailVerified: true,
            role: "customer"
        });
    } else {
        // 6. Link Google account with existing account
        if (user.googleId && user.googleId !== googleId) {
            return res.status(409).json({
                success: false,
                message: "This email is linked to another Google account"
            });
        }

        if (!user.googleId) {
            user.googleId = googleId;
        }

        user.isEmailVerified = true;
        await user.save();
    }

    // 7. Check account status
    if (!user.isActive) {
        return res.status(403).json({
            success: false,
            message: "Your account has been disabled"
        });
    }

    // 8. Generate application JWT
    const jwtToken = generateToken(user._id);

    // 9. Store JWT in HTTP-only cookie
    res.cookie("token", jwtToken, cookieOptions);

    // 10. Send response
    return res.status(200).json({
        success: true,
        message: "Google login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});

module.exports = { googleLogin };