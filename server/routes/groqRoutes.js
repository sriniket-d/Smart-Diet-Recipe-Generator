const express = require("express");
const router = express.Router();
const { generateGroqRecipe } = require("../controllers/groqController");

// POST /api/groq/recipe - Generate recipe using Groq AI
router.post("/recipe", generateGroqRecipe);

module.exports = router;
