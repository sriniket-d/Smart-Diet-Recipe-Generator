const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Recipe = require('../models/Recipe');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const sampleRecipes = [
  // NON-VEG RECIPES
  {
    name: 'Grilled Chicken Salad',
    type: 'non-veg',
    calories: 320,
    ingredients: ['200g grilled chicken breast', '2 cups mixed greens', '1 tomato, diced', '1/2 cucumber, sliced', '2 tbsp olive oil', '1 tbsp lemon juice', 'Salt and pepper to taste'],
    steps: ['Grill the chicken breast until fully cooked', 'Slice the chicken into strips', 'Mix greens, tomato, and cucumber in a bowl', 'Add chicken on top', 'Drizzle with olive oil and lemon juice', 'Season with salt and pepper'],
    protein: 35, carbs: 12, fat: 14, prepTime: 10, cookTime: 15, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Salmon with Asparagus',
    type: 'non-veg',
    calories: 420,
    ingredients: ['200g salmon fillet', '150g asparagus spears', '2 tbsp olive oil', '2 cloves garlic, minced', 'Lemon zest', 'Salt and pepper'],
    steps: ['Preheat oven to 400°F', 'Season salmon with salt, pepper, and lemon zest', 'Toss asparagus with olive oil and garlic', 'Place salmon and asparagus on baking sheet', 'Bake for 15-18 minutes until salmon is cooked through'],
    protein: 38, carbs: 8, fat: 24, prepTime: 10, cookTime: 18, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Turkey Wrap',
    type: 'non-veg',
    calories: 340,
    ingredients: ['1 whole wheat tortilla', '100g sliced turkey breast', '2 lettuce leaves', '2 tomato slices', '1/4 avocado, sliced', '1 tbsp mustard', '1 slice cheese (optional)'],
    steps: ['Lay tortilla flat on a surface', 'Spread mustard on tortilla', 'Layer turkey, lettuce, tomato, and avocado', 'Add cheese if using', 'Roll tightly and cut in half', 'Serve immediately or wrap for later'],
    protein: 24, carbs: 35, fat: 10, prepTime: 5, cookTime: 0, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Chicken Biryani',
    type: 'non-veg',
    calories: 520,
    ingredients: ['300g basmati rice', '400g chicken pieces', '2 onions sliced', '1 cup yogurt', '2 tbsp biryani masala', 'Saffron soaked in milk', 'Ghee', 'Fresh mint and coriander'],
    steps: ['Marinate chicken with yogurt and spices for 2 hours', 'Cook rice until 70% done', 'Fry onions until golden', 'Layer rice and chicken alternately', 'Top with fried onions, mint, and saffron milk', 'Cook on dum for 45 minutes'],
    protein: 28, carbs: 65, fat: 18, prepTime: 30, cookTime: 60, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Fish Curry',
    type: 'non-veg',
    calories: 380,
    ingredients: ['500g fish fillets', '400ml coconut milk', '2 onions chopped', '3 tomatoes', '2 tbsp curry powder', 'Ginger-garlic paste', 'Curry leaves', 'Tamarind paste'],
    steps: ['Heat oil and add curry leaves', 'Sauté onions until golden', 'Add ginger-garlic paste and curry powder', 'Add tomatoes and cook until soft', 'Add coconut milk and tamarind', 'Add fish and simmer for 15 minutes'],
    protein: 32, carbs: 12, fat: 22, prepTime: 15, cookTime: 25, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Butter Chicken',
    type: 'non-veg',
    calories: 450,
    ingredients: ['500g chicken pieces', '200ml heavy cream', '3 tomatoes', '2 tbsp butter', '1 tbsp garam masala', 'Ginger-garlic paste', 'Cashews', 'Fenugreek leaves'],
    steps: ['Marinate chicken with yogurt and spices', 'Grill chicken until cooked', 'Make tomato-cashew gravy', 'Add cream and butter', 'Add grilled chicken to gravy', 'Garnish with fenugreek leaves'],
    protein: 35, carbs: 15, fat: 28, prepTime: 20, cookTime: 30, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Prawn Curry',
    type: 'non-veg',
    calories: 320,
    ingredients: ['400g prawns', '300ml coconut milk', '2 onions', '3 green chilies', '1 tbsp red chili powder', 'Turmeric', 'Curry leaves', 'Mustard seeds'],
    steps: ['Clean and devein prawns', 'Heat oil and add mustard seeds', 'Add curry leaves and onions', 'Add spices and cook', 'Add coconut milk and bring to boil', 'Add prawns and cook for 8 minutes'],
    protein: 28, carbs: 8, fat: 18, prepTime: 15, cookTime: 20, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Chicken Tikka Masala',
    type: 'non-veg',
    calories: 480,
    ingredients: ['500g chicken tikka pieces', '200ml tomato puree', '150ml heavy cream', '2 tbsp tikka masala powder', 'Onions', 'Ginger-garlic paste', 'Butter'],
    steps: ['Prepare chicken tikka in tandoor or oven', 'Sauté onions until golden', 'Add ginger-garlic paste and spices', 'Add tomato puree and cook', 'Add cream and chicken tikka', 'Simmer for 10 minutes'],
    protein: 38, carbs: 18, fat: 26, prepTime: 25, cookTime: 35, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Mutton Rogan Josh',
    type: 'non-veg',
    calories: 520,
    ingredients: ['600g mutton pieces', '200g yogurt', '3 onions', '2 tbsp rogan josh masala', 'Whole spices', 'Saffron', 'Ghee', 'Ginger-garlic paste'],
    steps: ['Marinate mutton with yogurt and spices', 'Fry onions until brown', 'Add mutton and cook on high heat', 'Add water and pressure cook', 'Make gravy with fried onions', 'Combine mutton with gravy'],
    protein: 42, carbs: 12, fat: 32, prepTime: 30, cookTime: 90, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Tandoori Chicken',
    type: 'non-veg',
    calories: 380,
    ingredients: ['1 whole chicken', '200g yogurt', '2 tbsp tandoori masala', 'Lemon juice', 'Ginger-garlic paste', 'Red food color', 'Oil'],
    steps: ['Make deep cuts in chicken', 'Mix yogurt with all spices', 'Marinate chicken for 4 hours', 'Preheat oven to 220°C', 'Roast chicken for 45 minutes', 'Baste with oil occasionally'],
    protein: 45, carbs: 5, fat: 18, prepTime: 20, cookTime: 45, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop&crop=center'
  },

  // VEGETARIAN RECIPES
  {
    name: 'Paneer Tikka',
    type: 'veg',
    calories: 290,
    ingredients: ['200g paneer cubes', '1/2 cup yogurt', '1 tbsp tikka masala', '1 bell pepper, cubed', '1 onion, cubed', 'Lemon juice', 'Oil for grilling'],
    steps: ['Marinate paneer in yogurt and tikka masala for 30 minutes', 'Thread paneer, bell pepper, and onion on skewers', 'Grill or bake at 400°F for 15 minutes', 'Turn halfway through cooking', 'Serve hot with lemon wedges'],
    protein: 18, carbs: 15, fat: 18, prepTime: 35, cookTime: 15, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Greek Yogurt Parfait',
    type: 'veg',
    calories: 280,
    ingredients: ['1 cup Greek yogurt', '1/2 cup mixed berries', '2 tbsp granola', '1 tbsp honey', '1 tbsp almonds, sliced'],
    steps: ['Layer Greek yogurt in a glass or bowl', 'Add a layer of mixed berries', 'Sprinkle granola on top', 'Drizzle with honey', 'Top with sliced almonds', 'Serve immediately'],
    protein: 20, carbs: 38, fat: 6, prepTime: 5, cookTime: 0, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Paneer Butter Masala',
    type: 'veg',
    calories: 420,
    ingredients: ['300g paneer cubes', '200ml heavy cream', '3 tomatoes', '2 tbsp butter', 'Garam masala', 'Ginger-garlic paste', 'Cashews', 'Fenugreek leaves'],
    steps: ['Blend tomatoes and cashews into paste', 'Heat butter and add ginger-garlic paste', 'Add tomato paste and cook', 'Add cream and spices', 'Add paneer cubes gently', 'Garnish with fenugreek leaves'],
    protein: 22, carbs: 18, fat: 28, prepTime: 15, cookTime: 20, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Palak Paneer',
    type: 'veg',
    calories: 350,
    ingredients: ['300g paneer', '500g spinach', '2 onions', '3 tomatoes', 'Ginger-garlic paste', 'Green chilies', 'Cream', 'Garam masala'],
    steps: ['Blanch spinach and make puree', 'Sauté onions until golden', 'Add ginger-garlic paste and tomatoes', 'Add spinach puree and spices', 'Add paneer cubes', 'Finish with cream'],
    protein: 20, carbs: 15, fat: 22, prepTime: 20, cookTime: 25, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Aloo Gobi',
    type: 'veg',
    calories: 220,
    ingredients: ['3 potatoes cubed', '1 cauliflower cut into florets', '2 onions', 'Turmeric', 'Cumin seeds', 'Coriander powder', 'Green chilies', 'Fresh coriander'],
    steps: ['Heat oil and add cumin seeds', 'Add onions and sauté', 'Add potatoes and cook partially', 'Add cauliflower and spices', 'Cover and cook until tender', 'Garnish with fresh coriander'],
    protein: 6, carbs: 42, fat: 8, prepTime: 15, cookTime: 25, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Rajma Curry',
    type: 'veg',
    calories: 380,
    ingredients: ['2 cups kidney beans soaked overnight', '3 onions', '4 tomatoes', 'Ginger-garlic paste', 'Rajma masala', 'Bay leaves', 'Cumin seeds'],
    steps: ['Pressure cook soaked rajma until soft', 'Sauté onions until golden', 'Add ginger-garlic paste and tomatoes', 'Add cooked rajma with water', 'Add spices and simmer', 'Mash some beans for thickness'],
    protein: 18, carbs: 55, fat: 8, prepTime: 20, cookTime: 40, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Chole Bhature',
    type: 'veg',
    calories: 520,
    ingredients: ['2 cups chickpeas soaked', '2 cups flour for bhature', 'Yogurt', 'Chole masala', 'Onions', 'Tomatoes', 'Ginger-garlic paste', 'Oil for frying'],
    steps: ['Pressure cook chickpeas with tea bags', 'Make bhature dough with flour and yogurt', 'Prepare chole gravy with onions and tomatoes', 'Add cooked chickpeas to gravy', 'Roll and fry bhature', 'Serve hot together'],
    protein: 20, carbs: 75, fat: 18, prepTime: 30, cookTime: 45, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Masala Dosa',
    type: 'veg',
    calories: 350,
    ingredients: ['2 cups dosa batter', '3 potatoes boiled', '2 onions', 'Mustard seeds', 'Curry leaves', 'Turmeric', 'Green chilies', 'Oil'],
    steps: ['Prepare potato masala with onions and spices', 'Heat dosa pan and spread batter thin', 'Cook until golden and crispy', 'Add potato masala in center', 'Fold dosa and serve', 'Serve with coconut chutney and sambar'],
    protein: 12, carbs: 65, fat: 8, prepTime: 20, cookTime: 30, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Vegetable Biryani',
    type: 'veg',
    calories: 420,
    ingredients: ['2 cups basmati rice', 'Mixed vegetables', 'Yogurt', 'Biryani masala', 'Saffron', 'Fried onions', 'Mint leaves', 'Ghee'],
    steps: ['Soak rice for 30 minutes', 'Cook vegetables with spices', 'Parboil rice with whole spices', 'Layer rice and vegetables', 'Top with fried onions and saffron', 'Cook on dum for 45 minutes'],
    protein: 12, carbs: 78, fat: 12, prepTime: 25, cookTime: 60, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Paneer Makhani',
    type: 'veg',
    calories: 450,
    ingredients: ['300g paneer', '200ml heavy cream', 'Tomato puree', 'Cashews', 'Butter', 'Garam masala', 'Fenugreek leaves', 'Honey'],
    steps: ['Blend tomatoes and cashews', 'Heat butter and add tomato paste', 'Cook until oil separates', 'Add cream and spices', 'Add paneer cubes gently', 'Finish with fenugreek and honey'],
    protein: 24, carbs: 20, fat: 32, prepTime: 15, cookTime: 25, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=600&fit=crop&crop=center'
  },

  // VEGAN RECIPES
  {
    name: 'Quinoa Buddha Bowl',
    type: 'vegan',
    calories: 380,
    ingredients: ['1 cup cooked quinoa', '1/2 cup chickpeas, roasted', '1 cup roasted vegetables (broccoli, sweet potato, bell peppers)', '2 tbsp tahini', '1 tbsp lemon juice', 'Fresh herbs'],
    steps: ['Cook quinoa according to package instructions', 'Roast chickpeas with spices at 400°F for 20 minutes', 'Roast vegetables at 425°F for 25 minutes', 'Mix tahini with lemon juice and water to make dressing', 'Arrange all ingredients in a bowl', 'Drizzle with tahini dressing'],
    protein: 15, carbs: 58, fat: 10, prepTime: 15, cookTime: 30, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Vegetable Stir Fry',
    type: 'vegan',
    calories: 250,
    ingredients: ['2 cups mixed vegetables (broccoli, carrots, snap peas, mushrooms)', '2 tbsp soy sauce', '1 tbsp sesame oil', '2 cloves garlic, minced', '1 tsp ginger, grated', '1 tbsp sesame seeds'],
    steps: ['Heat sesame oil in a wok or large pan', 'Add garlic and ginger, sauté for 30 seconds', 'Add vegetables and stir fry for 5-7 minutes', 'Add soy sauce and toss well', 'Garnish with sesame seeds', 'Serve hot'],
    protein: 8, carbs: 32, fat: 10, prepTime: 10, cookTime: 10, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Lentil Soup',
    type: 'vegan',
    calories: 310,
    ingredients: ['1 cup red lentils', '4 cups vegetable broth', '1 onion, diced', '2 carrots, diced', '2 celery stalks, diced', '2 cloves garlic, minced', 'Cumin and turmeric', 'Salt and pepper'],
    steps: ['Sauté onion, carrots, and celery until soft', 'Add garlic and spices, cook for 1 minute', 'Add lentils and vegetable broth', 'Bring to boil, then simmer for 25 minutes', 'Blend partially if desired', 'Season to taste and serve'],
    protein: 18, carbs: 52, fat: 2, prepTime: 10, cookTime: 30, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Chickpea Curry',
    type: 'vegan',
    calories: 320,
    ingredients: ['2 cups cooked chickpeas', '400ml coconut milk', '2 onions', '3 tomatoes', 'Curry powder', 'Turmeric', 'Ginger-garlic paste', 'Cilantro'],
    steps: ['Sauté onions until golden', 'Add ginger-garlic paste and spices', 'Add tomatoes and cook until soft', 'Add coconut milk and chickpeas', 'Simmer for 15 minutes', 'Garnish with cilantro'],
    protein: 16, carbs: 45, fat: 12, prepTime: 15, cookTime: 25, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Avocado Toast',
    type: 'vegan',
    calories: 280,
    ingredients: ['2 slices whole grain bread', '1 ripe avocado', 'Cherry tomatoes', 'Red pepper flakes', 'Lemon juice', 'Salt and pepper', 'Hemp seeds'],
    steps: ['Toast bread until golden', 'Mash avocado with lemon juice', 'Spread avocado on toast', 'Top with sliced tomatoes', 'Sprinkle with red pepper flakes', 'Add hemp seeds and season'],
    protein: 8, carbs: 35, fat: 18, prepTime: 10, cookTime: 5, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Smoothie Bowl',
    type: 'vegan',
    calories: 320,
    ingredients: ['1 frozen banana', '1/2 cup frozen berries', '1/4 cup almond milk', '2 tbsp chia seeds', 'Granola', 'Fresh fruits', 'Coconut flakes'],
    steps: ['Blend frozen fruits with almond milk', 'Pour into bowl', 'Top with chia seeds and granola', 'Add fresh fruit slices', 'Sprinkle with coconut flakes', 'Serve immediately'],
    protein: 12, carbs: 58, fat: 8, prepTime: 10, cookTime: 0, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Vegetable Curry',
    type: 'vegan',
    calories: 280,
    ingredients: ['Mixed vegetables (cauliflower, peas, carrots)', 'Coconut milk', 'Curry paste', 'Onions', 'Garlic', 'Ginger', 'Cilantro', 'Lime juice'],
    steps: ['Sauté onions, garlic, and ginger', 'Add curry paste and cook', 'Add vegetables and coconut milk', 'Simmer until vegetables are tender', 'Add lime juice and cilantro', 'Serve with rice'],
    protein: 8, carbs: 42, fat: 12, prepTime: 15, cookTime: 20, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Chia Pudding',
    type: 'vegan',
    calories: 250,
    ingredients: ['3 tbsp chia seeds', '1 cup almond milk', '2 tbsp maple syrup', 'Vanilla extract', 'Fresh berries', 'Nuts', 'Coconut flakes'],
    steps: ['Mix chia seeds with almond milk', 'Add maple syrup and vanilla', 'Stir well and refrigerate overnight', 'Stir again in the morning', 'Top with berries and nuts', 'Add coconut flakes'],
    protein: 8, carbs: 28, fat: 12, prepTime: 10, cookTime: 0, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Stuffed Bell Peppers',
    type: 'vegan',
    calories: 320,
    ingredients: ['4 bell peppers', '1 cup quinoa cooked', 'Black beans', 'Corn', 'Onions', 'Tomatoes', 'Nutritional yeast', 'Herbs'],
    steps: ['Cut tops off peppers and remove seeds', 'Mix quinoa with beans, corn, and vegetables', 'Season with herbs and nutritional yeast', 'Stuff peppers with mixture', 'Bake at 375°F for 30 minutes', 'Serve hot'],
    protein: 14, carbs: 58, fat: 6, prepTime: 20, cookTime: 30, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Mushroom Risotto',
    type: 'vegan',
    calories: 380,
    ingredients: ['1 cup arborio rice', 'Mixed mushrooms', 'Vegetable broth', 'Nutritional yeast', 'White wine', 'Onions', 'Garlic', 'Herbs'],
    steps: ['Sauté mushrooms until golden', 'Sauté onions and garlic', 'Add rice and toast briefly', 'Add wine and let absorb', 'Add warm broth gradually', 'Stir in nutritional yeast and herbs'],
    protein: 12, carbs: 68, fat: 8, prepTime: 15, cookTime: 35, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop&crop=center'
  }
];

const seedRecipes = async () => {
  try {
    await Recipe.deleteMany({});
    await Recipe.insertMany(sampleRecipes);
    console.log('30 sample recipes with images added successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding recipes:', error);
    process.exit(1);
  }
};

seedRecipes();
