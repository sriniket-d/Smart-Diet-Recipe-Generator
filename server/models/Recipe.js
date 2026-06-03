const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a recipe name'],
    trim: true,
    maxlength: [100, 'Recipe name cannot be more than 100 characters']
  },
  type: {
    type: String,
    required: [true, 'Please specify recipe type'],
    enum: ['veg', 'non-veg', 'vegan']
  },
  calories: {
    type: Number,
    required: [true, 'Please add calorie information'],
    min: [0, 'Calories cannot be negative']
  },
  ingredients: [{
    type: String,
    required: true
  }],
  steps: [{
    type: String,
    required: true
  }],
  description: {
    type: String,
    trim: true,
    maxlength: [300, 'Description cannot be more than 300 characters'],
    default: ''
  },
  protein: {
    type: Number,
    default: 0
  },
  carbs: {
    type: Number,
    default: 0
  },
  fat: {
    type: Number,
    default: 0
  },
  prepTime: {
    type: Number,
    default: 0
  },
  cookTime: {
    type: Number,
    default: 0
  },
  servings: {
    type: Number,
    default: 1,
    min: 1
  },
  imageUrl: {
    type: String,
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster searches
recipeSchema.index({ type: 1, calories: 1 });
recipeSchema.index({ name: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
