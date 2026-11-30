const supabase = require("../config/supabase");
const crypto = require("crypto");
const path = require("path");

const uploadDigitalFile = async (file, folder = "products") => {
    try {
        const fileExt = path.extname(file.originalname);
        const uniqueName = `${crypto.randomUUID()}${fileExt}`;
        const filePath = `${folder}/${uniqueName}`;

        const { data, error } = await supabase.storage
            .from("digital-product-files")
            .upload(filePath, file.buffer, {
                contentType: file.mimetype,
                upsert: false,
            });

        if (error) {
            throw error;
        }

        return {
            path: data.path,
            fullPath: data.fullPath,
            fileName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
        };

    } catch (error) {
        console.error("Supabase upload error:", error.message);
        throw error;
    }
};

module.exports = uploadDigitalFile;