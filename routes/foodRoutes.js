const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// Naya Route: Database se saara khana laao (Homepage ke liye)
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch foods", error: error.message });
  }
});

// Route: Naya khana add karo
router.post("/add", async (req, res) => {
  try {
    const { name, price, description, category, image, restaurantId, isVeg } = req.body;
    
    const newFood = new Food({
      name, price, description, category, image, restaurant: restaurantId, isVeg
    });

    await newFood.save();
    res.status(201).json({ message: "Food added successfully!", food: newFood });
  } catch (error) {
    res.status(500).json({ message: "Failed to add food", error: error.message });
  }
});

// Route: Kisi ek restaurant ka khana laao
router.get("/restaurant/:restaurantId", async (req, res) => {
  try {
    const foods = await Food.find({ restaurant: req.params.restaurantId });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch foods", error: error.message });
  }
});

module.exports = router;