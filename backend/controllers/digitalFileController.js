const uploadDigitalFile = require("../utils/uploadDigitalFile");

const uploadDigitalFiles = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please upload at least one file",
            });
        }

        const uploadedFiles = [];

        for (const file of req.files) {
            const uploadedFile = await uploadDigitalFile(
                file,
                "products"
            );

            uploadedFiles.push(uploadedFile);
        }

        return res.status(200).json({
            success: true,
            message: "Files uploaded successfully",
            files: uploadedFiles,
        });

    } catch (error) {
        console.error("Digital file upload error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to upload files",
            error: error.message,
        });
    }
};

module.exports = {
    uploadDigitalFiles,
};