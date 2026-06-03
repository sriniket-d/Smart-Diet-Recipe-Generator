const Recipe = require('../models/Recipe');
const User = require('../models/User');

// @desc    Get all recipes
// @route   GET /api/recipes
// @access  Public
const getRecipes = async (req, res) => {
  try {
    const { type, maxCalories, search } = req.query;
    
    let query = {};
    
    // Filter by type
    if (type && type !== 'any') {
      query.type = type;
    }
    
    // Filter by max calories
    if (maxCalories) {
      query.calories = { $lte: parseInt(maxCalories) };
    }
    
    // Search by name
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single recipe
// @route   GET /api/recipes/:id
// @access  Public
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (recipe) {
      res.json(recipe);
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new recipe
// @route   POST /api/recipes
// @access  Private
const createRecipe = async (req, res) => {
  try {
    const {
      name,
      type,
      calories,
      ingredients,
      steps,
      protein,
      carbs,
      fat,
      prepTime,
      cookTime,
      servings,
      imageUrl,
      description
    } = req.body;

    const recipe = await Recipe.create({
      name,
      type,
      calories,
      ingredients,
      steps,
      protein,
      carbs,
      fat,
      prepTime,
      cookTime,
      servings,
      description,
      imageUrl,
      createdBy: req.user._id
    });

    res.status(201).json(recipe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update recipe
// @route   PUT /api/recipes/:id
// @access  Private
const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (recipe) {
      recipe.name = req.body.name || recipe.name;
      recipe.type = req.body.type || recipe.type;
      recipe.calories = req.body.calories || recipe.calories;
      recipe.ingredients = req.body.ingredients || recipe.ingredients;
      recipe.steps = req.body.steps || recipe.steps;
      recipe.protein = req.body.protein ?? recipe.protein;
      recipe.carbs = req.body.carbs ?? recipe.carbs;
      recipe.fat = req.body.fat ?? recipe.fat;
      recipe.prepTime = req.body.prepTime ?? recipe.prepTime;
      recipe.cookTime = req.body.cookTime ?? recipe.cookTime;
      recipe.servings = req.body.servings || recipe.servings;
      recipe.description = req.body.description ?? recipe.description;
      recipe.imageUrl = req.body.imageUrl ?? recipe.imageUrl;

      const updatedRecipe = await recipe.save();
      res.json(updatedRecipe);
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete recipe
// @route   DELETE /api/recipes/:id
// @access  Private
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (recipe) {
      await recipe.deleteOne();
      res.json({ message: 'Recipe removed' });
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recommended recipes based on user's calorie needs
// @route   GET /api/recipes/recommend
// @access  Private
const getRecommendedRecipes = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user.age || !user.height || !user.weight || !user.gender || !user.goal) {
      return res.status(400).json({ 
        message: 'Please complete your profile to get recommendations' 
      });
    }

    const { calculateBMR, calculateDailyCalories } = require('../utils/calorieCalculator');
    const bmr = calculateBMR(user.weight, user.height, user.age, user.gender);
    const dailyCalories = calculateDailyCalories(bmr, user.goal);
    
    // Get recipes within calorie budget (per meal, assuming 3 meals a day)
    const caloriesPerMeal = Math.round(dailyCalories / 3);
    
    let query = {
      calories: { $lte: caloriesPerMeal }
    };
    
    // Filter by diet type
    if (user.dietType && user.dietType !== 'any') {
      query.type = user.dietType;
    }
    
    const recipes = await Recipe.find(query).sort({ calories: -1 }).limit(20);
    
    res.json({
      dailyCalories,
      caloriesPerMeal,
      recommendedRecipes: recipes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add recipe to favorites
// @route   POST /api/recipes/:id/favorite
// @access  Private
const addToFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (user.favoriteRecipes.includes(req.params.id)) {
      return res.status(400).json({ message: 'Recipe already in favorites' });
    }

    user.favoriteRecipes.push(req.params.id);
    await user.save();

    res.json({ message: 'Recipe added to favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove recipe from favorites
// @route   DELETE /api/recipes/:id/favorite
// @access  Private
const removeFromFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.favoriteRecipes = user.favoriteRecipes.filter(
      recipeId => recipeId.toString() !== req.params.id
    );

    await user.save();

    res.json({ message: 'Recipe removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's favorite recipes
// @route   GET /api/recipes/favorites
// @access  Private
const getFavoriteRecipes = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('favoriteRecipes');
    res.json(user.favoriteRecipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getRecommendedRecipes,
  addToFavorites,
  removeFromFavorites,
  getFavoriteRecipes
};
