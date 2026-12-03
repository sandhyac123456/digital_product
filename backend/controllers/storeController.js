const Store = require("../models/Store");
const asyncHandler = require("../utils/asyncHandler");
const uploadImage = require("../utils/uploadImage");
const Product = require("../models/Product");
const User = require("../models/User");

const generateSlug = (name) => {
    return name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
};

// CREATE STORE

const createStore = asyncHandler(async (req, res) => {
    const { storeName, description, contactEmail, contactPhone } = req.body;

    // 1. Validate store name
    if (!storeName || !storeName.trim()) {
        return res.status(400).json({
            success: false,
            message: "Store name is required",
        });
    }

    // 2. Check store name length
    if (storeName.trim().length < 3) {
        return res.status(400).json({
            success: false,
            message: "Store name must be at least 3 characters long",
        });
    }

    // 3. Check whether user already owns a store
    const existingStore = await Store.findOne({
        owner: req.user._id
    });

    if (existingStore) {
        return res.status(409).json({
            success: false,
            message: "You already have a store",
        });
    }

    // 4. Generate slug
    const slug = generateSlug(storeName);

    // 5. Check slug availability
    const existingSlug = await Store.findOne({ slug });

    if (existingSlug) {
        return res.status(409).json({
            success: false,
            message: "This store name is already taken",
        });
    }

    // 6. Create store
    const store = await Store.create({
        owner: req.user._id,
        storeName: storeName.trim(),
        slug,
        description: description || "",
        contactEmail: contactEmail || req.user.email,
        contactPhone: contactPhone || req.user.phone || "",
        status: "pending",
        isActive: true,
    });

    // 7. Add seller role without removing customer role
    const updatedUser = await User.findByIdAndUpdate(
        req.user._id,
        {
            $addToSet: {
                roles: "seller"
            }
        },
        {
            new: true,
            runValidators: true
        }
    );

    // 8. Send response
    res.status(201).json({
        success: true,
        message: "Store created successfully. Waiting for admin approval.",
        store,
        user: {
            id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            roles: updatedUser.roles
        }
    });
});


// GET MY STORE

const getMyStore = asyncHandler(async (req, res) => {
    const store = await Store.findOne({
        owner: req.user._id,
    });

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "Store not found",
        });
    }

    const products = await Product.find({
        store: store._id,
        status: "published",
        isActive: true,
    })
        .populate("category", "name slug")
        .select("name slug description price images category createdAt")
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        store,
        products,
        count: products.length,
    });
});


// UPDATE MY STORE
const updateMyStore = asyncHandler(async (req, res) => {
    const {
        storeName,
        description,
        contactEmail,
        contactPhone
    } = req.body;

    const store = await Store.findOne({
        owner: req.user._id
    });

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "Store not found"
        });
    }

    // Update store name and generate slug
    if (storeName) {
        store.storeName = storeName.trim();

        let baseSlug = storeName
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        let slug = baseSlug;
        let count = 1;

        // Ensure slug is unique
        while (
            await Store.findOne({
                slug,
                _id: { $ne: store._id }
            })
        ) {
            count++;
            slug = `${baseSlug}-${count}`;
        }

        store.slug = slug;
    }

    if (description !== undefined) {
        store.description = description;
    }

    if (contactEmail !== undefined) {
        store.contactEmail = contactEmail;
    }

    if (contactPhone !== undefined) {
        store.contactPhone = contactPhone;
    }

    await store.save();

    res.status(200).json({
        success: true,
        message: "Store updated successfully",
        store
    });
});

// UPDATE STORE LOGO AND BANNER
const updateStoreImages = asyncHandler(async (req, res) => {
    const store = await Store.findOne({ owner: req.user._id });

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "Store not found",
        });
    }

    // Upload Logo
    if (req.files?.logo) {
        const uploadedLogo = await uploadImage(
            req.files.logo[0],
            "/stores/logos"
        );

        store.logo = {
            url: uploadedLogo.url,
            publicId: uploadedLogo.fileId,
        };
    }

    // Upload Banner
    if (req.files?.banner) {
        const uploadedBanner = await uploadImage(
            req.files.banner[0],
            "/stores/banners"
        );

        store.banner = {
            url: uploadedBanner.url,
            publicId: uploadedBanner.fileId,
        };
    }

    await store.save();

    res.status(200).json({
        success: true,
        message: "Store images updated successfully",
        store,
    });
});

// ================= ADMIN: GET PENDING STORES =================

const getPendingStores = asyncHandler(async (req, res) => {
    const stores = await Store.find({ status: "pending" })
        .populate("owner", "name email")
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: stores.length,
        stores,
    });
});


// ================= ADMIN: APPROVE STORE =================

const approveStore = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const store = await Store.findById(id);

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "Store not found",
        });
    }

    if (store.status !== "pending") {
        return res.status(400).json({
            success: false,
            message: `Store is already ${store.status}`,
        });
    }

    store.status = "active";
    store.isActive = true;

    await store.save();

    res.status(200).json({
        success: true,
        message: "Store approved successfully",
        store,
    });
});


// ================= ADMIN: REJECT STORE =================

const rejectStore = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const store = await Store.findById(id);

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "Store not found",
        });
    }

    if (store.status !== "pending") {
        return res.status(400).json({
            success: false,
            message: `Store is already ${store.status}`,
        });
    }

    store.status = "rejected";
    store.isActive = false;

    await store.save();

    res.status(200).json({
        success: true,
        message: "Store rejected successfully",
        store,
    });
});
// ================= PUBLIC STORE =================
const getPublicStore = asyncHandler(async (req, res) => {
    const { slug } = req.params;

    // 1. Find active store by slug
    const store = await Store.findOne({
        slug,
        status: "active",
        isActive: true,
    }).select(
        "storeName slug description logo banner createdAt"
    );

    if (!store) {
        return res.status(404).json({
            success: false,
            message: "Store not found",
        });
    }

    // 2. Fetch only this store's published products
    const products = await Product.find({
        store: store._id,
        status: "published",
        isActive: true,
    })
        .populate("category", "name slug")
        .select(
            "name slug description price images category createdAt"
        )
        .sort({ createdAt: -1 });

    // 3. Send store and products
    res.status(200).json({
        success: true,
        store,
        products,
        count: products.length,
    });
});

module.exports = {
    createStore,
    getMyStore,
    updateMyStore,
    updateStoreImages,
    getPendingStores,
    approveStore,
    rejectStore,
    getPublicStore
};