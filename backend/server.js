require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

const errorMiddleware = require("./middleware/errorMiddleware");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const publicProductRoutes = require("./routes/publicProductRoutes");
const orderRoutes = require("./routes/orderRoutes");
const customerOrderRoutes = require("./routes/customerOrderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const webhookRoutes = require("./routes/webhookRoutes");
const digitalFileRoutes = require("./routes/digitalFileRoutes");
const storeSettingsRoutes = require("./routes/storeSettingsRoutes");
const logoRoutes = require("./routes/logoRoutes");
const emailRoutes = require("./routes/emailRoutes");
const downloadRoutes = require("./routes/downloadRoutes");
const googleAuthRoutes = require("./routes/googleAuthRoutes");
const storeRoutes = require("./routes/storeRoutes");
const sellerProductRoutes = require("./routes/sellerProductRoutes");

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Webhook
app.use("/api/webhook", webhookRoutes);

// Body parser
app.use(express.json());
app.use(cookieParser());


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.send("Digital Product Store Backend is Running!");
});


// ==========================================
// API ROUTES
// ==========================================

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/auth/google", googleAuthRoutes);

app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/stores", storeRoutes);

//seller
app.use("/api/v1/seller/products", sellerProductRoutes);

// Categories (Public + Admin)
app.use("/api/v1/categories", categoryRoutes);

// Store Settings
app.use("/api/v1/store-settings", storeSettingsRoutes);

// Store Logo
app.use("/api/v1/logo", logoRoutes);

// Admin Products
app.use("/api/v1/admin/products", productRoutes);

app.use("/api/v1/admin/digital-files", digitalFileRoutes);

// Public Products
app.use("/api/v1/products", publicProductRoutes);

// Admin Orders
app.use("/api/v1/admin/orders", orderRoutes);

// Customer Orders
app.use("/api/v1/orders", customerOrderRoutes);

// Payments
app.use("/api/v1/payments", paymentRoutes);

// Email Testing Routes
app.use("/api/v1/emails", emailRoutes);

app.use("/api/v1/downloads", downloadRoutes);

// ==========================================
// 404 ROUTE
// ==========================================

app.use((req, res, next) =>    {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});


// ==========================================
// ERROR MIDDLEWARE
// ==========================================

app.use(errorMiddleware);


// ==========================================
// START SERVER
// ==========================================

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();