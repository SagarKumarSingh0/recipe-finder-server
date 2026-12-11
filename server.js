require("dotenv").config();
const express = require("express");
const aiRoutes = require("./routes/aiRoutes");
const cors = require("cors");
const connectDB = require("./config/db");

// Routes Import
const authRoutes = require("./routes/authRoutes");
const foodRoutes = require("./routes/foodRoutes");
const emailRoutes = require("./routes/emailRoutes"); 
const orderRoutes = require("./routes/orderRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");

// Database Connect
connectDB();

const app = express(); // <-- Pehle app banao

// Middleware
app.use(cors());
app.use(express.json());

// Routes Use
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/email", emailRoutes); 
app.use("/api/orders", orderRoutes);
app.use("/api/restaurants", restaurantRoutes);

app.get("/", (req, res) => {
  res.send("Recipe Finder Backend is running! 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});