const express = require('express');
const router = express.Router();
const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getRecommendedRecipes,
  addToFavorites,
  removeFromFavorites,
  getFavoriteRecipes
} = require('../controllers/recipeController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getRecipes)
  .post(protect, createRecipe);

router.get('/recommend', protect, getRecommendedRecipes);
router.get('/favorites', protect, getFavoriteRecipes);

router.route('/:id')
  .get(getRecipeById)
  .put(protect, updateRecipe)
  .delete(protect, deleteRecipe);

router.route('/:id/favorite')
  .post(protect, addToFavorites)
  .delete(protect, removeFromFavorites);

module.exports = router;
