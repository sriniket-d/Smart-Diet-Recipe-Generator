const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Recipe = require('../models/Recipe');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const sampleRecipes = [
  {
    name: 'Grilled Chicken Salad',
    type: 'non-veg',
    calories: 320,
    ingredients: [
      '200g grilled chicken breast',
      '2 cups mixed greens',
      '1 tomato, diced',
      '1/2 cucumber, sliced',
      '2 tbsp olive oil',
      '1 tbsp lemon juice',
      'Salt and pepper to taste'
    ],
    steps: [
      'Grill the chicken breast until fully cooked',
      'Slice the chicken into strips',
      'Mix greens, tomato, and cucumber in a bowl',
      'Add chicken on top',
      'Drizzle with olive oil and lemon juice',
      'Season with salt and pepper'
    ],
    protein: 35,
    carbs: 12,
    fat: 14,
    prepTime: 10,
    cookTime: 15,
    servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Quinoa Buddha Bowl',
    type: 'vegan',
    calories: 380,
    ingredients: [
      '1 cup cooked quinoa',
      '1/2 cup chickpeas, roasted',
      '1 cup roasted vegetables (broccoli, sweet potato, bell peppers)',
      '2 tbsp tahini',
      '1 tbsp lemon juice',
      'Fresh herbs'
    ],
    steps: [
      'Cook quinoa according to package instructions',
      'Roast chickpeas with spices at 400°F for 20 minutes',
      'Roast vegetables at 425°F for 25 minutes',
      'Mix tahini with lemon juice and water to make dressing',
      'Arrange all ingredients in a bowl',
      'Drizzle with tahini dressing'
    ],
    protein: 15,
    carbs: 58,
    fat: 10,
    prepTime: 15,
    cookTime: 30,
    servings: 1
  },
  {
    name: 'Paneer Tikka',
    type: 'veg',
    calories: 290,
    ingredients: [
      '200g paneer cubes',
      '1/2 cup yogurt',
      '1 tbsp tikka masala',
      '1 bell pepper, cubed',
      '1 onion, cubed',
      'Lemon juice',
      'Oil for grilling'
    ],
    steps: [
      'Marinate paneer in yogurt and tikka masala for 30 minutes',
      'Thread paneer, bell pepper, and onion on skewers',
      'Grill or bake at 400°F for 15 minutes',
      'Turn halfway through cooking',
      'Serve hot with lemon wedges'
    ],
    protein: 18,
    carbs: 15,
    fat: 18,
    prepTime: 35,
    cookTime: 15,
    servings: 1
  },
  {
    name: 'Salmon with Asparagus',
    type: 'non-veg',
    calories: 420,
    ingredients: [
      '200g salmon fillet',
      '150g asparagus spears',
      '2 tbsp olive oil',
      '2 cloves garlic, minced',
      'Lemon zest',
      'Salt and pepper'
    ],
    steps: [
      'Preheat oven to 400°F',
      'Season salmon with salt, pepper, and lemon zest',
      'Toss asparagus with olive oil and garlic',
      'Place salmon and asparagus on baking sheet',
      'Bake for 15-18 minutes until salmon is cooked through'
    ],
    protein: 38,
    carbs: 8,
    fat: 24,
    prepTime: 10,
    cookTime: 18,
    servings: 1
  },
  {
    name: 'Vegetable Stir Fry',
    type: 'vegan',
    calories: 250,
    ingredients: [
      '2 cups mixed vegetables (broccoli, carrots, snap peas, mushrooms)',
      '2 tbsp soy sauce',
      '1 tbsp sesame oil',
      '2 cloves garlic, minced',
      '1 tsp ginger, grated',
      '1 tbsp sesame seeds'
    ],
    steps: [
      'Heat sesame oil in a wok or large pan',
      'Add garlic and ginger, sauté for 30 seconds',
      'Add vegetables and stir fry for 5-7 minutes',
      'Add soy sauce and toss well',
      'Garnish with sesame seeds',
      'Serve hot'
    ],
    protein: 8,
    carbs: 32,
    fat: 10,
    prepTime: 10,
    cookTime: 10,
    servings: 1
  },
  {
    name: 'Greek Yogurt Parfait',
    type: 'veg',
    calories: 280,
    ingredients: [
      '1 cup Greek yogurt',
      '1/2 cup mixed berries',
      '2 tbsp granola',
      '1 tbsp honey',
      '1 tbsp almonds, sliced'
    ],
    steps: [
      'Layer Greek yogurt in a glass or bowl',
      'Add a layer of mixed berries',
      'Sprinkle granola on top',
      'Drizzle with honey',
      'Top with sliced almonds',
      'Serve immediately'
    ],
    protein: 20,
    carbs: 38,
    fat: 6,
    prepTime: 5,
    cookTime: 0,
    servings: 1
  },
  {
    name: 'Lentil Soup',
    type: 'vegan',
    calories: 310,
    ingredients: [
      '1 cup red lentils',
      '4 cups vegetable broth',
      '1 onion, diced',
      '2 carrots, diced',
      '2 celery stalks, diced',
      '2 cloves garlic, minced',
      'Cumin and turmeric',
      'Salt and pepper'
    ],
    steps: [
      'Sauté onion, carrots, and celery until soft',
      'Add garlic and spices, cook for 1 minute',
      'Add lentils and vegetable broth',
      'Bring to boil, then simmer for 25 minutes',
      'Blend partially if desired',
      'Season to taste and serve'
    ],
    protein: 18,
    carbs: 52,
    fat: 2,
    prepTime: 10,
    cookTime: 30,
    servings: 2
  },
  {
    name: 'Turkey Wrap',
    type: 'non-veg',
    calories: 340,
    ingredients: [
      '1 whole wheat tortilla',
      '100g sliced turkey breast',
      '2 lettuce leaves',
      '2 tomato slices',
      '1/4 avocado, sliced',
      '1 tbsp mustard',
      '1 slice cheese (optional)'
    ],
    steps: [
      'Lay tortilla flat on a surface',
      'Spread mustard on tortilla',
      'Layer turkey, lettuce, tomato, and avocado',
      'Add cheese if using',
      'Roll tightly and cut in half',
      'Serve immediately or wrap for later'
    ],
    protein: 24,
    carbs: 35,
    fat: 10,
    prepTime: 5,
    cookTime: 0,
    servings: 1
  }
];

const seedRecipes = async () => {
  try {
    await Recipe.deleteMany({});
    await Recipe.insertMany(sampleRecipes);
    console.log('Sample recipes added successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding recipes:', error);
    process.exit(1);
  }
};

seedRecipes();
