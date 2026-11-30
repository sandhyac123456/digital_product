
const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    // console.log("\n===== FILE FILTER DEBUG =====");
    // console.log("File Name:", file.originalname);
    // console.log("MIME Type:", file.mimetype);
    // console.log("Field Name:", file.fieldname);
    // console.log("===========================\n");

    const allowedTypes = [
        "application/pdf",
        "application/zip",
        "application/x-zip-compressed",
        "image/jpeg",
        "image/png",
        "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
        console.log("File validation: PASSED");
        cb(null, true);
    } else {
        console.log("File validation: FAILED");
        cb(new Error("Only PDF, ZIP and image files are allowed"), false);
    }
};

const uploadDigitalFile = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50 MB per file
        files: 10,
    },
});

module.exports = uploadDigitalFile;
