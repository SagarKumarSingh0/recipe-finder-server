const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const { email, password, name } = req.body;
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({ name, email, password });
  }
  res.json({ message: "Login successful", user });
});

module.exports = router;