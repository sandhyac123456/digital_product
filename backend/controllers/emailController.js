const asyncHandler = require("../utils/asyncHandler");
const sendEmail = require("../utils/sendEmail");
const orderConfirmationEmail = require("../templates/emails/orderConfirmationEmail");

const testOrderConfirmationEmail = asyncHandler(async (req, res) =>    {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email address is required",
        });
    }

    const html = orderConfirmationEmail({
        customerName: "Test Customer",
        orderId: "TEST-ORDER-12345",
        items: [
            {
                name: "MERN Stack Course",
                price: 999,
                quantity: 1,
            },
            {
                name: "React Masterclass",
                price: 499,
                quantity: 2,
            },
        ],
        totalAmount: 1997,
        currency: "INR",
    });

    await sendEmail({
        to: email,
        subject: "Test Order Confirmation - DigitalStore",
        html,
    });

    res.status(200).json({
        success: true,
        message: "Test order confirmation email sent successfully",
    });
});

module.exports = {
    testOrderConfirmationEmail,
};