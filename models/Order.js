const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  items: [
    {
      id: Number,
      name: String,
      price: Number,
      qty: Number,
      image: String
    }
  ],
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["cod", "upi"], required: true },
  status: { type: String, default: "Preparing" },
  deliveryAddress: { type: String, required: true },
  phone: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);