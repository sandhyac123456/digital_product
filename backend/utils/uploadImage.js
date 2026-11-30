const imagekit = require("../config/imagekit");

const uploadImage = async (file, folder = "/products") => {
    try {
        const response = await imagekit.upload({
            file: file.buffer,
            fileName: file.originalname,
            folder: folder,
        });

        return {
            url: response.url,
            fileId: response.fileId,
            name: response.name,
            filePath: response.filePath,
        };
    } catch (error) {
        console.error("ImageKit upload error:", error.message);
        throw new Error("Image upload failed");
    }
};

module.exports = uploadImage;