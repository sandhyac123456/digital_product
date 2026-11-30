const express = require("express");
const router = express.Router();

const uploadLogo = require("../middleware/uploadLogo");
const { uploadStoreLogo } = require("../controllers/logoController");
const { protect } = require("../middleware/authMiddleware");
const {adminOnly} = require("../middleware/adminMiddleware");

router.post(
    "/upload",
    protect,
    adminOnly,
    uploadLogo.single("logo"),
    uploadStoreLogo
);

module.exports = router;