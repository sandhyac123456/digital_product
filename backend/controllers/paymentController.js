const razorpay = require("../config/razorpay");
const Order = require("../models/Order");
const Payment = require("../models/Payment");
const asyncHandler = require("../utils/asyncHandler");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
const orderConfirmationEmail = require("../templates/emails/orderConfirmationEmail");
const Download = require("../models/Download");

// VERIFY RAZORPAY PAYMENT
const verifyPayment = asyncHandler(async (req, res) => {
    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
    } = req.body;

    // 1. Validate received data
    if (
        !razorpay_order_id ||
        !razorpay_payment_id ||
        !razorpay_signature
    ) {
        return res.status(400).json({
            success: false,
            message: "Payment verification details are required",
        });
    }

    // 2. Find our payment record
    const payment = await Payment.findOne({
        razorpayOrderId: razorpay_order_id,
        user: req.user._id,
    });

    if (!payment) {
        return res.status(404).json({
            success: false,
            message: "Payment record not found",
        });
    }

    // 3. Verify Razorpay signature
    const generatedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

    const signatureBuffer = Buffer.from(razorpay_signature, "hex");
    const generatedBuffer = Buffer.from(generatedSignature, "hex");

    const isSignatureValid =
        signatureBuffer.length === generatedBuffer.length &&
        crypto.timingSafeEqual(signatureBuffer, generatedBuffer);

    if (!isSignatureValid) {
        return res.status(400).json({
            success: false,
            message: "Invalid payment signature",
        });
    }

    // 4. Fetch payment directly from Razorpay
    const razorpayPayment = await razorpay.payments.fetch(
        razorpay_payment_id
    );

    // 5. Verify payment details
    if (
        razorpayPayment.order_id !== razorpay_order_id ||
        razorpayPayment.amount !== payment.amount ||
        razorpayPayment.currency !== payment.currency
    ) {
        return res.status(400).json({
            success: false,
            message: "Payment details mismatch",
        });
    }

    // 6. Check if payment is captured
    if (razorpayPayment.status !== "captured") {
        return res.status(400).json({
            success: false,
            message: `Payment is not captured. Current status: ${razorpayPayment.status}`,
        });
    }

    // 7. Find related MongoDB order
   const order = await Order.findOne({
    _id: payment.order,
    user: req.user._id,
});

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found",
        });
    }

    // 8. Update Payment record
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.paymentStatus = "captured";
    payment.paymentMethod = razorpayPayment.method;
    payment.capturedAt = new Date();

    await payment.save();

const updatedOrder = await Order.findOneAndUpdate(
    {
        _id: order._id,
        paymentStatus: "pending",
    },
    {
        $set: {
            paymentStatus: "paid",
            orderStatus: "completed",
        },
    },
    {
        new: true,
    }
);

// Check whether this request updated the order
const isAlreadyPaid = !updatedOrder;

// 10. Ensure download access for purchased products
const downloadPromises = order.items.map(async (item) => {
    return Download.findOneAndUpdate(
        {
            user: req.user._id,
            product: item.product,
            order: order._id,
        },
        {
            $setOnInsert: {
                user: req.user._id,
                product: item.product,
                order: order._id,
                maxDownloads: 5,
                totalDownloads: 0,
                expiresAt: null,
                isRevoked: false,
                revokedAt: null,
                lastDownloadedAt: null,
            },
        },
        {
            upsert: true,
            returnDocument: "after",
        }
    );
});

const downloadRecords = await Promise.all(downloadPromises);

console.log("DOWNLOAD ACCESS CREATED/VERIFIED:", downloadRecords);

    // 11. Send Order Confirmation Email only once
if (!isAlreadyPaid) {
    try {
        await sendEmail({
            to: req.user.email,
            subject: "Order Confirmation - DigitalStore",
            html: orderConfirmationEmail({
                customerName: req.user.name,
                orderId: order._id,
                items: order.items,
                totalAmount: order.totalAmount,
                currency: order.currency,
            }),
        });
    } catch (error) {
        console.error("Order confirmation email failed:", error.message);
    }
}

    // 12. Send success response
    res.status(200).json({
        success: true,
        message: "Payment verified and order completed successfully",
        data: {
            orderId: order._id,
            paymentId: payment._id,
            razorpayPaymentId: razorpay_payment_id,
            amount: order.totalAmount,
            paymentStatus: order.paymentStatus,
            orderStatus: order.orderStatus,
        },
    });
});

// CREATE RAZORPAY ORDER
const createPaymentOrder = asyncHandler(async (req, res) => {
    const { orderId } = req.body;

    // 1. Validate orderId
    if (!orderId) {
        return res.status(400).json({
            success: false,
            message: "Order ID is required",
        });
    }

    // 2. Find order belonging to logged-in customer
    const order = await Order.findOne({
        _id: orderId,
        user: req.user._id,
    });

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found",
        });
    }
// Prevent duplicate payment verification
if (order.paymentStatus === "paid") {
    return res.status(200).json({
        success: true,
        message: "Payment already verified. Order is completed.",
        data: {
            orderId: order._id,
            paymentId: payment._id,
            razorpayPaymentId: payment.razorpayPaymentId,
            amount: order.totalAmount,
            paymentStatus: order.paymentStatus,
            orderStatus: order.orderStatus,
        },
    });
}
    // 3. Check order status
    if (order.orderStatus !== "pending") {
        return res.status(400).json({
            success: false,
            message: "This order cannot be paid",
        });
    }

    if (order.paymentStatus !== "pending") {
        return res.status(400).json({
            success: false,
            message: "Payment is not pending for this order",
        });
    }

    // 4. Check valid amount
    if (!order.totalAmount || order.totalAmount <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid order amount",
        });
    }

    // Convert Rupees to Paise
    const amountInPaise = Math.round(order.totalAmount * 100);

    // 5. Check if payment order already exists
    const existingPayment = await Payment.findOne({
        order: order._id,
        paymentStatus: "pending",
    });

    if (existingPayment) {
        return res.status(200).json({
            success: true,
            message: "Payment order already exists",
            data: {
                mongoOrderId: order._id,
                razorpayOrderId: existingPayment.razorpayOrderId,
                amount: existingPayment.amount,
                currency: existingPayment.currency,
                key: process.env.RAZORPAY_KEY_ID,
            },
        });
    }

    // 6. Create Razorpay Order
    const razorpayOrder = await razorpay.orders.create({
        amount: amountInPaise,
        currency: "INR",
        receipt: `order_${order._id.toString()}`,
    });

    // 7. Save payment in MongoDB
    const payment = await Payment.create({
        user: req.user._id,
        order: order._id,
        provider: "razorpay",
        razorpayOrderId: razorpayOrder.id,
        amount: amountInPaise,
        currency: "INR",
        paymentStatus: "pending",
    });

    // 8. Send response
    res.status(201).json({
        success: true,
        message: "Razorpay order created successfully",
        data: {
            mongoOrderId: order._id,
            paymentId: payment._id,
            razorpayOrderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            key: process.env.RAZORPAY_KEY_ID,
        },
    });
});

module.exports = {
    verifyPayment,
    createPaymentOrder
};