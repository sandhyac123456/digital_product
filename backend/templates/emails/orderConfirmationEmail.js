const orderConfirmationEmail = ({
    customerName,
    orderId,
    items,
    totalAmount,
    currency = "INR",
}) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </head>

    <body style="margin:0; padding:0; background:#f4f4f4; font-family:Arial,sans-serif;">

        <div style="max-width:600px; margin:30px auto; background:#ffffff; border-radius:10px; overflow:hidden;">

            <div style="background:#4f46e5; padding:25px; text-align:center; color:white;">
                <h1 style="margin:0;">DigitalStore</h1>
                <p style="margin:10px 0 0;">Order Confirmation</p>
            </div>

            <div style="padding:30px;">

                <h2>Hello ${customerName || "Customer"} 👋</h2>

                <p>
                    Thank you for your order! Your order has been successfully placed.
                </p>

                <div style="background:#f9fafb; padding:15px; border-radius:8px;">
                    <p><strong>Order ID:</strong> ${orderId}</p>
                    <p><strong>Payment Status:</strong> Paid</p>
                </div>

                <h3>Order Summary</h3>

                <table width="100%" cellpadding="10" cellspacing="0"
                    style="border-collapse:collapse; border:1px solid #ddd;">

                    <thead>
                        <tr style="background:#f3f4f6;">
                            <th align="left">Product</th>
                            <th align="center">Qty</th>
                            <th align="right">Price</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${items.map(item => `
                            <tr>
                                <td style="border-bottom:1px solid #eee;">
                                    ${item.name}
                                </td>

                                <td align="center" style="border-bottom:1px solid #eee;">
                                    ${item.quantity}
                                </td>

                                <td align="right" style="border-bottom:1px solid #eee;">
                                    ${currency} ${item.price}
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>

                </table>

                <h3 style="text-align:right; margin-top:20px;">
                    Total: ${currency} ${totalAmount}
                </h3>

                <p>
                    Your digital products will be available for download shortly.
                </p>

                <p>
                    If you have any questions, feel free to contact our support team.
                </p>

                <p>
                    Regards,<br/>
                    <strong>DigitalStore Team</strong>
                </p>

            </div>

            <div style="background:#f3f4f6; padding:15px; text-align:center; font-size:12px; color:#666;">
                © ${new Date().getFullYear()} DigitalStore. All rights reserved.
            </div>

        </div>

    </body>
    </html>
    `;
};

module.exports = orderConfirmationEmail;