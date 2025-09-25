// server/aiService.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

// This creates a class to handle our AI calls
class AIService {
  constructor() {
    // Connect to Google's AI using our secret key
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Choose which AI model to use
    this.model = this.genAI.getGenerativeModel({ model: "gemini-pro" });
  }

  // This function will get predictions from the AI
  async getWastePredictions() {
    try {
      // Create a message/prompt for the AI
      const prompt = `You are a food waste analysis AI. Generate realistic data for a dashboard showing:
      - total waste prevented (around 1000-3000 kg)
      - active listings (around 50-200)
      - average expiry days (1-5 days)
      - top 5 waste categories with amounts and percentages
      - 4 locations with waste amounts
      - 3 suggestions with types (warning, info, success)
      Return ONLY a valid JSON object without any other text.`;

      // Send the prompt to the AI
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Try to find the JSON in the AI's response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("AI didn't return valid JSON");
      }
    } catch (error) {
      console.error("AI Service Error:", error);
      // If AI fails, return some basic fallback data
      return {
        totalWastePrevented: 1250,
        activeListings: 85,
        averageExpiryDays: 2.5,
        topWasteCategories: [
          { category: "Vegetables", amount: 42.5, percentage: 30 },
          { category: "Fruits", amount: 35.2, percentage: 25 }
        ],
        wasteByLocation: [
          { city: "Banglore", wasteAmount: 65.5 }
        ],
        suggestions: [
          {
            type: "info",
            title: "System Initializing",
            description: "AI analysis is being set up"
          }
        ]
      };
    }
  }
}

// Make this class available to other files
module.exports = new AIService();