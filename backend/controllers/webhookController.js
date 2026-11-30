
const crypto = require("crypto");

const Payment = require("../models/Payment");
const Order = require("../models/Order");
const WebhookEvent = require("../models/WebhookEvent");

const handleRazorpayWebhook = async (req, res) => {
  let webhookEvent;

  try {
    // 1. Raw request body and signature
    const signature = req.headers["x-razorpay-signature"];
    const eventId = req.headers["x-razorpay-event-id"];

    if (!signature || !eventId) {
      return res.status(400).json({
        success: false,
        message: "Missing webhook signature or event ID",
      });
    }

    // 2. Verify webhook signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(req.body)
      .digest("hex");

    const receivedBuffer = Buffer.from(signature, "hex");
    const expectedBuffer = Buffer.from(expectedSignature, "hex");

    if (
      receivedBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(receivedBuffer, expectedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid webhook signature",
      });
    }

    // 3. Parse verified raw body
    const payload = JSON.parse(req.body.toString("utf8"));
    const eventType = payload.event;

    // 4. Check duplicate event
    const existingEvent = await WebhookEvent.findOne({ eventId });

    if (existingEvent) {
      // Already processed events should not be processed again
      if (existingEvent.status === "processed") {
        return res.status(200).json({
          success: true,
          message: "Webhook event already processed",
        });
      }

      // Failed or pending events can continue processing
      webhookEvent = existingEvent;
    }

    // 5. Extract payment details
    const paymentEntity = payload.payload?.payment?.entity;

    if (!paymentEntity) {
      return res.status(200).json({
        success: true,
        message: "Payment entity not found, event ignored",
      });
    }

    const razorpayOrderId = paymentEntity.order_id;
    const razorpayPaymentId = paymentEntity.id;

    // 6. Find payment in database
    const payment = await Payment.findOne({
      razorpayOrderId,
    });

    if (!payment) {
      return res.status(200).json({
        success: true,
        message: "Payment record not found",
      });
    }

    // 7. Create event if it does not already exist
    if (!webhookEvent) {
      try {
        webhookEvent = await WebhookEvent.create({
          eventId,
          eventType,
          paymentId: razorpayPaymentId,
          orderId: razorpayOrderId,
          status: "pending",
        });
      } catch (error) {
        // Concurrent duplicate event
        if (error.code === 11000) {
          return res.status(200).json({
            success: true,
            message: "Duplicate webhook event ignored",
          });
        }

        throw error;
      }
    }

    // 8. Handle payment.captured
    if (eventType === "payment.captured") {
      payment.razorpayPaymentId = razorpayPaymentId;
      payment.paymentStatus = "captured";
      payment.paymentMethod = paymentEntity.method;
      payment.capturedAt = new Date();

      await payment.save();

      const order = await Order.findById(payment.order);

      if (order) {
        order.paymentStatus = "paid";
        order.orderStatus = "completed";
        await order.save();
      }
    }

    // 9. Handle payment.failed
    else if (eventType === "payment.failed") {
      payment.razorpayPaymentId = razorpayPaymentId;
      payment.paymentStatus = "failed";
      payment.failureReason =
        paymentEntity.error_description ||
        paymentEntity.error_reason ||
        "Payment failed";

      await payment.save();

      const order = await Order.findById(payment.order);

      // Never downgrade a successful paid order
      if (order && order.paymentStatus !== "paid") {
        order.paymentStatus = "failed";
        await order.save();
      }
    }

    // 10. Mark event as processed
    webhookEvent.status = "processed";
    webhookEvent.processedAt = new Date();
    webhookEvent.errorMessage = null;

    await webhookEvent.save();

    return res.status(200).json({
      success: true,
      message: "Webhook processed successfully",
    });
  } catch (error) {
    // Duplicate webhook event
    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        message: "Duplicate webhook event ignored",
      });
    }

    // Mark event as failed so it can be retried
    if (webhookEvent) {
      try {
        webhookEvent.status = "failed";
        webhookEvent.errorMessage = error.message;
        await webhookEvent.save();
      } catch (saveError) {
        console.error("Webhook event status update failed:", saveError.message);
      }
    }

    console.error("Webhook Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Webhook processing failed",
    });
  }
};

module.exports = {
  handleRazorpayWebhook,
};
