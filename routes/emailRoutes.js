const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

// OTP store karne ke liye memory (Testing ke liye)
const otpStore = new Map();

// Transporter setup (Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // .env se aayega
    pass: process.env.EMAIL_PASS, // .env se aayega
  },
});

router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  try {
    // Email bhejo
    await transporter.sendMail({
      from: `"Recipe Finder" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Your Password - Recipe Finder",
      html: `<h2>Password Reset Request</h2><p>Your OTP to reset password is: <strong style="font-size:24px; color: #FF6B35;">${otp}</strong></p>`,
    });

    // OTP save karo (5 min ke liye)
    otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    res.json({ success: true, message: "OTP sent to your email!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});

// Naya Route 2: OTP verify karke naya password set karo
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

  // OTP sahi hai, ab database mein password update karo
  // Abhi ke liye hum demo kar rahe hain. Real app mein yahan User model se update karenge.
  otpStore.delete(email);
  res.json({ success: true, message: "Password reset successful!" });
});
// OTP Send Route
router.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(1000 + Math.random() * 9000).toString(); // 4 digit OTP

  try {
    await transporter.sendMail({
      from: `"Recipe Finder" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Recipe Finder OTP",
      html: `<h2>Welcome to Recipe Finder!</h2><p>Your OTP code is: <strong style="font-size:24px; color: #FF6B35;">${otp}</strong></p><p>This code expires in 5 minutes.</p>`,
    });

    // OTP save karo (5 minute ke liye)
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

  otpStore.delete(email); // OTP use hone ke baad delete
  res.json({ success: true, message: "OTP verified successfully!" });
});

module.exports = router;
