const imagekit = require("../config/imagekit");
const StoreSettings = require("../models/storeSettings");

const uploadStoreLogo = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a logo image",
            });
        }

        // Upload image to ImageKit
        const uploadedImage = await imagekit.upload({
            file: req.file.buffer,
            fileName: `store-logo-${Date.now()}`,
            folder: "/DigitalStore/logos",
        });

        // Save logo URL in MongoDB
        const settings = await StoreSettings.findOneAndUpdate(
            { settingsKey: "default" },
            {
                $set: {
                    storeLogo: uploadedImage.url,
                },
            },
            {
                upsert: true,
                returnDocument: "after",
                runValidators: true,
                setDefaultsOnInsert: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Store logo uploaded and saved successfully",
            logo: {
                url: uploadedImage.url,
                fileId: uploadedImage.fileId,
                name: uploadedImage.name,
            },
            settings,
        });

    } catch (error) {
        console.error("Store logo upload error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to upload and save store logo",
            error: error.message,
        });
    }
};

module.exports = {
    uploadStoreLogo,
};