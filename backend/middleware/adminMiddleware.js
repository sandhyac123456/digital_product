
const adminOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    if (!req.user.roles?.includes("admin")) {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }

    next();
};

const sellerOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    if (!req.user.roles?.includes("seller")) {
        return res.status(403).json({
            success: false,
            message: "Access denied. Seller only."
        });
    }

    next();
};

const customerOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    if (!req.user.roles?.includes("customer")) {
        return res.status(403).json({
            success: false,
            message: "Access denied. Customer only."
        });
    }

    next();
};

module.exports = {
    adminOnly,
    sellerOnly,
    customerOnly
};
