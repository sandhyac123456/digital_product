
const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

    const allowedTypes = [
    "application/pdf",
    "application/zip",
    "application/x-zip-compressed",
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
