const express = require("express");
const router = express.Router();
const sendEmail = require("../utils/email");

// OTP store karne ke liye memory (Testing ke liye)
const otpStore = new Map();

// OTP Send Route
router.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  try {
    await sendEmail({
      email: email,
      subject: "Your Recipe Finder OTP",
      message: `Welcome to Recipe Finder! Your OTP code is: ${otp}. This code expires in 5 minutes.`,
    });

    otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    console.log(`OTP for ${email}: ${otp}`);

    res.json({ success: true, message: "OTP sent successfully!" });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});

// OTP Verify Route
router.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  const record = otpStore.get(email);

  if (!record) {
    return res.status(400).json({ success: false, message: "No OTP requested for this email" });
  }
  if (Date.now() > record.expiresAt) {
    otpStore.delete(email);
    return res.status(400).json({ success: false, message: "OTP expired" });
  }
  if (record.otp !== otp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  otpStore.delete(email);
  res.json({ success: true, message: "OTP verified successfully!" });
});

// Forgot Password - OTP bhejo
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  try {
    await sendEmail({
      email: email,
      subject: "Reset Your Password - Recipe Finder",
      message: `Your OTP to reset password is: ${otp}. This code expires in 5 minutes.`,
    });

    otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    res.json({ success: true, message: "OTP sent to your email!" });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});

// Reset Password - OTP verify karke password update karo
router.post("/reset-password", (req, res) => {
  const { email, otp, newPassword } = req.body;
  const record = otpStore.get(email);

  if (!record) {
    return res.status(400).json({ success: false, message: "No OTP requested" });
  }
  if (Date.now() > record.expiresAt) {
    return res.status(400).json({ success: false, message: "OTP expired" });
  }
  if (record.otp !== otp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  otpStore.delete(email);
  res.json({ success: true, message: "Password reset successful!" });
});

module.exports = router;