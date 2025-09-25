const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Simple in-memory storage for chat sessions
const conversations = {};

/**
 * @route   POST /api/ai/chat
 * @desc    Chat with AgriBot (Gemini)
 */
router.post("/chat", async (req, res) => {
  try {
    const { message, sessionId, role } = req.body;

    if (!message || !sessionId) {
      return res.status(400).json({ msg: "Message and sessionId are required" });
    }

    // Create session if it doesn’t exist
    if (!conversations[sessionId]) {
      conversations[sessionId] = [];
    }

    // Save user message
    conversations[sessionId].push({ role: "user", content: message });

    // Role-based system prompt
    let systemPrompt = "You are AgriBot, an AI assistant for agriculture, waste reduction, and farming advice.";
    if (role === "buyer") systemPrompt = "You are AgriBot, guiding buyers with sourcing and storage tips.";
    if (role === "seller") systemPrompt = "You are AgriBot, helping sellers reduce waste and increase sales.";
    if (role === "farmer") systemPrompt = "You are AgriBot, supporting farmers with crop care and yield improvement.";

    // Build conversation history
    const history = conversations[sessionId]
      .map((msg) => `${msg.role === "user" ? "👨‍🌾 User" : "🤖 AgriBot"}: ${msg.content}`)
      .join("\n");

    const prompt = `${systemPrompt}\n\nConversation so far:\n${history}\n\nNow reply to the latest user message in a helpful way.`;

    // Call Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    const reply = result.response.text();

    // Save bot reply
    conversations[sessionId].push({ role: "assistant", content: reply });

    res.json({ reply });
  } catch (error) {
    console.error("AI Chat error:", error.message);
    res.status(500).json({ msg: "AI server error", error: error.message });
  }
});

module.exports = router;
