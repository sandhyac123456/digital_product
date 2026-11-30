
const StoreSettings = require("../models/storeSettings");

// GET STORE SETTINGS
const getStoreSettings = async (req, res) => {
  try {
    let settings = await StoreSettings.findOne({
      settingsKey: "default",
    });

    // If settings do not exist, create default settings
    if (!settings) {
      settings = await StoreSettings.create({
        settingsKey: "default",
      });
    }

    res.status(200).json({
      success: true,
      message: "Store settings fetched successfully",
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch store settings",
      error: error.message,
    });
  }
};

// UPDATE STORE SETTINGS
const updateStoreSettings = async (req, res) => {
  try {
    const {
      storeName,
      storeLogo,
      contactEmail,
      contactPhone,
      storeDescription,
      currency,
      socialLinks,
    } = req.body;

    const updatedSettings = await StoreSettings.findOneAndUpdate(
      { settingsKey: "default" },
      {
        $set: {
          ...(storeName !== undefined && { storeName }),
          ...(storeLogo !== undefined && { storeLogo }),
          ...(contactEmail !== undefined && { contactEmail }),
          ...(contactPhone !== undefined && { contactPhone }),
          ...(storeDescription !== undefined && { storeDescription }),
          ...(currency !== undefined && { currency }),
          ...(socialLinks !== undefined && { socialLinks }),
        },
      },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Store settings updated successfully",
      settings: updatedSettings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update store settings",
      error: error.message,
    });
  }
};

module.exports = {
  getStoreSettings,
  updateStoreSettings,
};
