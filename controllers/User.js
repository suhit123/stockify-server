const generator = require("../utilities/GenerateString");
const otpModel = require("../models/otp");
const userModel = require("../models/users");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Generate OTP
const generateOtp = async (req, res) => {
  try {
    const email = req.body.email;
    const otp = "1234"; // Generate a 4-character OTP

    // Remove any existing OTP for the email
    await otpModel.deleteOne({ email });
    console.log("✅ Existing OTP (if any) deleted");

    const newOtp = new otpModel({ email, code: otp });
    await newOtp.save();

    return res.status(200).json({ success: true, otp });
  } catch (error) {
    console.error("❌ Error generating OTP:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

// Register user
const register = async (req, res) => {
  try {
    const { email, name, otp } = req.body;

    // Verify OTP
    const foundOtp = await otpModel.findOne({ email, code: otp });
    if (!foundOtp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    // Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // Create new user
    const newUser = new userModel({ email, name, role: "user" });
    await newUser.save();

    // Delete used OTP
    await otpModel.deleteOne({ email, code: otp });
    console.log("✅ OTP deleted after successful registration");

    return res
      .status(200)
      .json({ success: true, message: "Registration successful" });
  } catch (error) {
    console.error("❌ Error during registration:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Verify OTP
    const foundOtp = await otpModel.findOne({ email, code: otp });
    if (!foundOtp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    // Find user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User does not exist" });
    }

    // Generate JWT
    const token = jwt.sign(
      { email: user.email, id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "100h" } // ✅ should be expiresIn, not expires
    );

    // Delete used OTP
    await otpModel.deleteOne({ email, code: otp });
    console.log("✅ OTP deleted after successful login");

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user,
      token,
    });
  } catch (error) {
    console.error("❌ Error during login:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

const checkLogin = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const email = decoded.email;
        return res.status(200).json({ success: true, email });
    } catch (error) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }
}

exports.generateOtp = generateOtp;
exports.register = register;
exports.login = login;
exports.checkLogin = checkLogin;
