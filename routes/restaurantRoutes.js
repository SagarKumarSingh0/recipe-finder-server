const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

// 1. Naya Restaurant Register karo (Status: Pending)
router.post("/register", async (req, res) => {
  try {
    const { name, ownerName, email, phone, address, city, description } = req.body;
    
    // Check karo email pehle se toh nahi hai
    const existing = await Restaurant.findOne({ email });
    if (existing) return res.status(400).json({ message: "Restaurant with this email already exists." });

    const newRestaurant = new Restaurant({
      name, ownerName, email, phone, address, city, description
    });
    
    await newRestaurant.save();
    res.status(201).json({ message: "Application submitted successfully! Wait for admin approval." });
  } catch (error) {
    res.status(500).json({ message: "Error submitting application", error: error.message });
  }
});

// 2. Admin ke liye: Saare Pending Restaurants laao
router.get("/pending", async (req, res) => {
  try {
    const pending = await Restaurant.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json(pending);
  } catch (error) {
    res.status(500).json({ message: "Error fetching pending restaurants", error: error.message });
  }
});

// 3. Admin ke liye: Status Update karo (Approve/Reject)
router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body; // "approved" ya "rejected"
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ message: `Restaurant ${status} successfully`, restaurant });
  } catch (error) {
    res.status(500).json({ message: "Error updating status", error: error.message });
  }
});
// 4. Customer ke liye: Saare Approved Restaurants laao
router.get("/approved", async (req, res) => {
  try {
    const approved = await Restaurant.find({ status: "approved" }).sort({ createdAt: -1 });
    res.json(approved);
  } catch (error) {
    res.status(500).json({ message: "Error fetching restaurants", error: error.message });
  }
});

module.exports = router;