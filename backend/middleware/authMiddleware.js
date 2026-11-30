const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) =>    {
    // 1. Cookie se token lena
    const token = req.cookies.token;

    // 2. Token check
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, token missing"
        });
    }

    // 3. JWT verify
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Token se user ID nikalna
    const user = await User.findById(decoded.id);

    // 5. User existence check
    if (!user) {
        return res.status(401).json({
            success: false,
            message: "User not found"
        });
    }

    // 6. Account status check
    if (!user.isActive) {
        return res.status(403).json({
            success: false,
            message: "Account is disabled"
        });
    }

    // 7. User ko request ke saath attach karna
    req.user = user;

    // 8. Request ko next controller tak bhejna
    next();
});

module.exports = { protect };