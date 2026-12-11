const express = require("express");
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const prompt = `You are ChefMate AI, a world-class culinary expert for the app 'Recipe Finder'. 
    You help users with:
    1. Food recommendations (based on mood, budget, or diet).
    2. Cooking instructions and recipes.
    3. Ingredient substitutions.
    4. Global cuisine information.
    Keep your answers short, friendly, and helpful. Do not give overly long essays.
    
    User asks: ${message}`;

    let response;
    let retries = 3; // 3 baar try karega

    // Retry Logic
    for (let i = 0; i < retries; i++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents: prompt,
        });
        break; // Agar success ho gaya toh loop se bahar
      } catch (error) {
        if (error.status === 503 && i < retries - 1) {
          console.log(`Model busy, retrying... (${i + 1}/${retries})`);
          await new Promise((resolve) => setTimeout(resolve, 2000)); // 2 sec wait
        } else {
          throw error;
        }
      }
    }

    res.json({ reply: response.text });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ message: "AI failed to respond", error: error.message });
  }
});

module.exports = router;