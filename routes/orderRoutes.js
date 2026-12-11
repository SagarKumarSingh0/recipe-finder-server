const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// 1. Create a new order
router.post("/", async (req, res) => {
  try {
    const { userEmail, items, totalAmount, paymentMethod, deliveryAddress, phone } = req.body;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = new Order({
      userEmail, items, totalAmount, paymentMethod, deliveryAddress, phone
    });
    
    await order.save();
    res.status(201).json({ message: "Order placed successfully", orderId: order._id });
  } catch (error) {
    res.status(500).json({ message: "Error placing order", error: error.message });
  }
});

// 2. Get order history for a specific user
router.get("/:email", async (req, res) => {
  try {
    const orders = await Order.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
});

module.exports = router;