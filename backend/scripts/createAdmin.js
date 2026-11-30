require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");
const bcrypt = require("bcrypt");

const createAdmin = async () => {
    try {
        await connectDB();

        const adminExists = await User.findOne({ role: "admin" });

        if (adminExists) {
            console.log("An admin account already exists.");
            process.exit(0);
        }

        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin credentials are missing in environment variables.");
        }

        const email = ADMIN_EMAIL.trim().toLowerCase();

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("This email already belongs to an existing user.");
            console.log("Admin was not created. Choose a different email.");
            process.exit(1);
        }

        if (ADMIN_PASSWORD.length < 8) {
            throw new Error("Admin password must be at least 8 characters.");
        }

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        const admin = await User.create({
            name: ADMIN_NAME.trim(),
            email,
            password: hashedPassword,
            role: "admin",
            isActive: true,
            isEmailVerified: true
        });

        console.log("Admin account created successfully!");
        console.log("Admin email:", admin.email);

        process.exit(0);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exit(1);
    }
};

createAdmin();