const express = require("express");
const router = express.Router();

const uploadDigitalFile = require("../middleware/uploadDigitalFileMiddleware");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const { uploadDigitalFiles } = require("../controllers/digitalFileController");

router.post(
    "/upload",
    protect,
    adminOnly,
    uploadDigitalFile.array("files", 10),
    uploadDigitalFiles
);

module.exports = router;