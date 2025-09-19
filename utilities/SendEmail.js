const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

function sendEmailWithPass(recipientEmail, otp, cleanBase64) {
  try {
    // Setup transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // TLS on port 587
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.ADMIN_EMAIL_PASS,
      },
    });

    // Mail options
    const mailOptions = {
      from: process.env.ADMIN_EMAIL,
      to: recipientEmail,
      subject: "Hey here is your Stockify OTP",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2 style="color: #4CAF50;">Your OTP Code</h2>
            <p style="font-size: 16px;">Use the following OTP to verify your email address:</p>
            <h1 style="font-size: 32px; color: #333;">${otp}</h1>
            <p style="font-size: 14px; color: #777;">This OTP is valid for 5 minutes.</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #aaa;">If you did not request this, please ignore this email.</p>
        </div>
      `
    };
    console.log(mailOptions);
  } catch (error) {
    console.error("❌ Failed to send email:", error);
    return { success: false, error };
  }
}

exports.sendEmailWithPass = sendEmailWithPass;
