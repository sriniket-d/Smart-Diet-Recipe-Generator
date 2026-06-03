const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generate recipe using Google's Gemini AI
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.generateGeminiRecipe = async (req, res) => {
  try {
    const { diet = 'any', calories = '', query } = req.body;

    // Validate input
    if (!query || query.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a recipe description or ingredients',
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: 'GEMINI_API_KEY is not configured',
      });
    }

    // Initialize the model
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Create the prompt
    const prompt = `
You are an expert chef specializing in Indian and international cuisine with deep knowledge of nutrition.
Generate a detailed, authentic recipe based on the following requirements:

Diet: ${diet}
Max Calories: ${calories}
Request: ${query}

CRITICAL INSTRUCTIONS:
- Respond ONLY with valid JSON
- NO markdown formatting
- NO code blocks
- NO explanatory text before or after the JSON
- Use this EXACT structure:

{
  "name": "Recipe name",
  "calories": "approximate calories per serving as a string",
  "servings": "number of servings as a string",
  "prepTime": "preparation time in minutes as a string",
  "cookTime": "cooking time in minutes as a string",
  "ingredients": ["ingredient 1 with precise quantity", "ingredient 2 with precise quantity"],
  "steps": ["detailed step 1", "detailed step 2", "detailed step 3"],
  "nutrition": {
      "protein": "amount in grams as a string",
      "carbs": "amount in grams as a string",
      "fat": "amount in grams as a string"
  }
}

IMPORTANT:
- Make ingredients list complete and precise with measurements
- Make steps clear, detailed, and easy to follow
- Ensure nutrition values are realistic
- If Indian cuisine, use authentic spices and techniques`;

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean and parse the response
    const cleanText = text.replace(/```json|```/g, '').trim();
    const recipe = JSON.parse(cleanText);

    // Validate the response structure
    if (!recipe.name || !recipe.ingredients || !recipe.steps) {
      throw new Error('Invalid recipe format received from AI');
    }

    // Ensure arrays
    if (!Array.isArray(recipe.ingredients)) {
      recipe.ingredients = [recipe.ingredients];
    }
    if (!Array.isArray(recipe.steps)) {
      recipe.steps = [recipe.steps];
    }

    return res.json({
      success: true,
      recipe,
    });

  } catch (error) {
    console.error('Gemini Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to generate recipe',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};
