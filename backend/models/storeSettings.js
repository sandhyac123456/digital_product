
const mongoose = require("mongoose");

const storeSettingsSchema = new mongoose.Schema(
  {
    settingsKey: {
      type: String,
      default: "default",
      unique: true,
      immutable: true,
    },

    storeName: {
      type: String,
      default: "DigitalStore",
      trim: true,
    },

    storeLogo: {
      type: String,
      default: "",
    },

    contactEmail: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    contactPhone: {
      type: String,
      default: "",
      trim: true,
    },

    storeDescription: {
      type: String,
      default: "Your digital products marketplace.",
      trim: true,
    },

    currency: {
      type: String,
      default: "INR",
    },

    socialLinks: {
      instagram: {
        type: String,
        default: "",
      },
      facebook: {
        type: String,
        default: "",
      },
      twitter: {
        type: String,
        default: "",
      },
      website: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  }
);

const StoreSettings = mongoose.model(
  "StoreSettings",
  storeSettingsSchema
);

module.exports = StoreSettings;
