
const mongoose = require("mongoose");

const webhookEventSchema = new mongoose.Schema(
    {
        eventId: {
            type: String,
            required: true,
            unique: true
        },

        eventType: {
            type: String,
            required: true
        },

        paymentId: {
            type: String,
            default: ""
        },

        orderId: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["pending", "processed", "failed"],
            default: "pending"
        },

        processedAt: {
            type: Date,
            default: null
        },

        errorMessage: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const WebhookEvent = mongoose.model(
    "WebhookEvent",
    webhookEventSchema
);

module.exports = WebhookEvent;
