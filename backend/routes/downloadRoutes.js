const express = require("express");
const router = express.Router();

const {
    downloadProduct,
    getMyDownloads,
} = require("../controllers/downloadController");

const {protect} = require("../middleware/authMiddleware");

// Get My Downloads
router.get(
    "/my-downloads",
    protect,
    getMyDownloads
);

// Download Product
router.get(
    "/:productId/:orderId",
    protect,
    downloadProduct
);

module.exports = router;