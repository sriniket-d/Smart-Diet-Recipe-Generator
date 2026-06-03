const express = require('express');
const router = express.Router();
const { generateGeminiRecipe } = require('../controllers/geminiController');

// POST /api/gemini/recipe - Generate recipe using Gemini AI
router.post('/recipe', generateGeminiRecipe);

module.exports = router;
