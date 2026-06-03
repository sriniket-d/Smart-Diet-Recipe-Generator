const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Valid Groq models
const MODEL_FALLBACKS = [
  "llama3-70b",     // Best
  "mixtral-8x7b",   // Very good
  "llama3-8b"       // Backup
];

exports.generateGroqRecipe = async (req, res) => {
  try {
    const { diet, calories, query } = req.body;

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "GROQ_API_KEY missing in .env"
      });
    }

    if (!query || query.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid recipe query"
      });
    }

    const prompt = `
Generate an Indian recipe in JSON format only.

Diet: ${diet}
Max Calories: ${calories}
Request: ${query}

JSON format:
{
  "name": "",
  "calories": "",
  "ingredients": [],
  "steps": [],
  "nutrition": {
      "protein": "",
      "carbs": "",
      "fat": ""
  }
}
`;

    let result = null;

    for (const model of MODEL_FALLBACKS) {
      try {
        console.log("Trying model:", model);

        const completion = await groq.chat.completions.create({
          model,
          messages: [{ role: "user", content: prompt }],
          temperature: 0.6
        });

        const text = completion.choices[0].message.content;

        result = JSON.parse(text);
        break;

      } catch (error) {
        console.log(`Model ${model} failed → Trying next...`);
      }
    }

    if (!result) {
      return res.status(500).json({
        success: false,
        message: "All Groq models failed due to rate limit. Try again in 1 min."
      });
    }

    return res.json({
      success: true,
      recipe: result
    });

  } catch (err) {
    console.error("Groq Error:", err);
    return res.status(500).json({
      success: false,
      message: "AI recipe generation failed"
    });
  }
};
