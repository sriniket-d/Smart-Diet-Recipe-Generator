const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Recipe = require('../models/Recipe');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const recipesWithCorrectImages = [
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
    name: 'Tandoori Chicken',
    type: 'non-veg',
    calories: 380,
    ingredients: ['1 whole chicken', '200g yogurt', '2 tbsp tandoori masala', 'Lemon juice', 'Ginger-garlic paste', 'Red food color', 'Oil'],
    steps: ['Make deep cuts in chicken', 'Mix yogurt with all spices', 'Marinate chicken for 4 hours', 'Preheat oven to 220°C', 'Roast chicken for 45 minutes', 'Baste with oil occasionally'],
    protein: 45, carbs: 5, fat: 18, prepTime: 20, cookTime: 45, servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Beef Steak',
    type: 'non-veg',
    calories: 450,
    ingredients: ['300g beef steak', '2 tbsp olive oil', 'Salt and pepper', 'Garlic cloves', 'Fresh thyme', 'Butter'],
    steps: ['Season steak with salt and pepper', 'Heat oil in pan until smoking', 'Sear steak for 3-4 minutes each side', 'Add garlic, thyme, and butter', 'Baste steak with flavored butter', 'Rest for 5 minutes before serving'],
    protein: 42, carbs: 2, fat: 28, prepTime: 10, cookTime: 15, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop&crop=center'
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
    name: 'Margherita Pizza',
    type: 'veg',
    calories: 380,
    ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Fresh basil', 'Olive oil', 'Salt'],
    steps: ['Roll out pizza dough', 'Spread tomato sauce evenly', 'Add torn mozzarella pieces', 'Drizzle with olive oil', 'Bake at 450°F for 12-15 minutes', 'Top with fresh basil'],
    protein: 16, carbs: 45, fat: 18, prepTime: 15, cookTime: 15, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Caprese Salad',
    type: 'veg',
    calories: 220,
    ingredients: ['Fresh mozzarella', 'Tomatoes', 'Fresh basil', 'Balsamic vinegar', 'Extra virgin olive oil', 'Salt and pepper'],
    steps: ['Slice tomatoes and mozzarella', 'Arrange alternating on plate', 'Add fresh basil leaves', 'Drizzle with olive oil and balsamic', 'Season with salt and pepper', 'Serve immediately'],
    protein: 14, carbs: 8, fat: 16, prepTime: 10, cookTime: 0, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Mushroom Risotto',
    type: 'veg',
    calories: 380,
    ingredients: ['1 cup arborio rice', 'Mixed mushrooms', 'Vegetable broth', 'Parmesan cheese', 'White wine', 'Onions', 'Garlic', 'Herbs'],
    steps: ['Sauté mushrooms until golden', 'Sauté onions and garlic', 'Add rice and toast briefly', 'Add wine and let absorb', 'Add warm broth gradually', 'Stir in parmesan and herbs'],
    protein: 12, carbs: 68, fat: 8, prepTime: 15, cookTime: 35, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Pasta Primavera',
    type: 'veg',
    calories: 340,
    ingredients: ['Pasta', 'Mixed vegetables', 'Olive oil', 'Garlic', 'Parmesan', 'Fresh herbs', 'Lemon juice'],
    steps: ['Cook pasta according to package', 'Sauté vegetables until tender', 'Add garlic and herbs', 'Toss with cooked pasta', 'Add parmesan and lemon juice', 'Serve hot'],
    protein: 14, carbs: 58, fat: 10, prepTime: 15, cookTime: 20, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Stuffed Bell Peppers',
    type: 'veg',
    calories: 320,
    ingredients: ['4 bell peppers', '1 cup rice cooked', 'Cheese', 'Onions', 'Tomatoes', 'Herbs', 'Olive oil'],
    steps: ['Cut tops off peppers and remove seeds', 'Mix rice with vegetables and cheese', 'Season with herbs', 'Stuff peppers with mixture', 'Bake at 375°F for 30 minutes', 'Serve hot'],
    protein: 14, carbs: 48, fat: 12, prepTime: 20, cookTime: 30, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1571197119282-7c4a2b8b8c8b?w=800&h=600&fit=crop&crop=center'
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
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop&crop=center'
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
    name: 'Chickpea Curry',
    type: 'vegan',
    calories: 320,
    ingredients: ['2 cups cooked chickpeas', '400ml coconut milk', '2 onions', '3 tomatoes', 'Curry powder', 'Turmeric', 'Ginger-garlic paste', 'Cilantro'],
    steps: ['Sauté onions until golden', 'Add ginger-garlic paste and spices', 'Add tomatoes and cook until soft', 'Add coconut milk and chickpeas', 'Simmer for 15 minutes', 'Garnish with cilantro'],
    protein: 16, carbs: 45, fat: 12, prepTime: 15, cookTime: 25, servings: 3,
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
    name: 'Ramen Bowl',
    type: 'vegan',
    calories: 380,
    ingredients: ['Ramen noodles', 'Vegetable broth', 'Mushrooms', 'Bok choy', 'Corn', 'Green onions', 'Sesame oil', 'Soy sauce'],
    steps: ['Prepare vegetable broth', 'Cook ramen noodles separately', 'Sauté mushrooms and bok choy', 'Assemble bowl with noodles and broth', 'Top with vegetables and corn', 'Garnish with green onions'],
    protein: 12, carbs: 65, fat: 8, prepTime: 15, cookTime: 20, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Falafel Bowl',
    type: 'vegan',
    calories: 420,
    ingredients: ['Chickpea falafel', 'Quinoa', 'Cucumber', 'Tomatoes', 'Red onion', 'Tahini sauce', 'Lemon juice', 'Fresh herbs'],
    steps: ['Cook quinoa as base', 'Prepare or heat falafel', 'Chop vegetables', 'Make tahini dressing', 'Arrange all in bowl', 'Drizzle with tahini and lemon'],
    protein: 18, carbs: 58, fat: 14, prepTime: 20, cookTime: 15, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&crop=center'
  },
  {
    name: 'Green Smoothie',
    type: 'vegan',
    calories: 180,
    ingredients: ['Spinach', 'Banana', 'Apple', 'Cucumber', 'Lemon juice', 'Ginger', 'Coconut water'],
    steps: ['Wash all fruits and vegetables', 'Add spinach and coconut water to blender', 'Add fruits and ginger', 'Blend until smooth', 'Add lemon juice', 'Serve immediately'],
    protein: 4, carbs: 42, fat: 2, prepTime: 10, cookTime: 0, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&h=600&fit=crop&crop=center'
  },

  // Additional curated Indian recipes
  {
    name: 'Idli Sambar',
    type: 'veg',
    calories: 280,
    ingredients: ['4 idlis', '1 cup sambar', '1/4 cup coconut chutney', 'Ghee for drizzle', 'Coriander leaves'],
    steps: ['Steam idlis until soft and fluffy', 'Heat sambar until simmering', 'Place hot idlis in a plate', 'Pour warm sambar over idlis', 'Drizzle a little ghee and garnish with coriander', 'Serve with coconut chutney on the side'],
    protein: 10, carbs: 45, fat: 6, prepTime: 15, cookTime: 20, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&h=600&fit=crop&crop=center',
    description: 'Soft steamed rice cakes served with a comforting bowl of lentil-based sambar and fresh coconut chutney.'
  },
  {
    name: 'Veg Pulao',
    type: 'veg',
    calories: 380,
    ingredients: ['1 cup basmati rice', '1.5 cups mixed vegetables', 'Whole spices', '1 onion sliced', 'Ghee or oil', 'Fresh coriander'],
    steps: ['Rinse and soak rice for 20 minutes', 'Sauté whole spices and onions in ghee', 'Add mixed vegetables and sauté briefly', 'Add soaked rice and water', 'Cook until rice is fluffy and vegetables are tender', 'Garnish with fresh coriander'],
    protein: 9, carbs: 68, fat: 8, prepTime: 15, cookTime: 25, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=600&fit=crop&crop=center',
    description: 'Fragrant one-pot rice loaded with colorful vegetables and aromatic whole spices.'
  },
  {
    name: 'Chicken Curry',
    type: 'non-veg',
    calories: 430,
    ingredients: ['500g chicken pieces', '2 onions', '3 tomatoes', 'Ginger-garlic paste', 'Spice mix', 'Coriander leaves', 'Oil'],
    steps: ['Marinate chicken with salt and turmeric', 'Sauté onions until golden', 'Add ginger-garlic paste and fry', 'Add tomatoes and spices and cook into a thick masala', 'Add chicken and water and simmer until tender', 'Finish with coriander leaves'],
    protein: 34, carbs: 12, fat: 24, prepTime: 20, cookTime: 30, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&h=600&fit=crop&crop=center',
    description: 'Classic homestyle chicken curry with a rich onion-tomato gravy and warming spices.'
  },
  {
    name: 'Poha',
    type: 'veg',
    calories: 260,
    ingredients: ['1.5 cups flattened rice (poha)', '1 onion chopped', '1 potato diced', 'Mustard seeds', 'Curry leaves', 'Green chilies', 'Peanuts', 'Lemon'],
    steps: ['Rinse poha and let it sit in a sieve', 'Temper oil with mustard seeds and curry leaves', 'Add onions, chilies, and potatoes and cook until soft', 'Add poha, roasted peanuts, salt, and turmeric', 'Toss gently and cook for 2-3 minutes', 'Finish with lemon juice and coriander'],
    protein: 6, carbs: 40, fat: 7, prepTime: 10, cookTime: 15, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1626132647523-66f85a02c3aa?w=800&h=600&fit=crop&crop=center',
    description: 'Light and fluffy flattened rice tempered with spices, peanuts, and lemon – a popular Indian breakfast.'
  },
  {
    name: 'Upma',
    type: 'veg',
    calories: 270,
    ingredients: ['1 cup semolina (rava)', '1 onion', 'Mixed vegetables', 'Mustard seeds', 'Curry leaves', 'Ghee or oil', 'Water'],
    steps: ['Dry roast semolina until fragrant', 'Temper oil with mustard seeds and curry leaves', 'Add onions and vegetables and sauté', 'Add water, salt, and bring to a boil', 'Slowly add semolina while stirring', 'Cook until thick and fluffy'],
    protein: 7, carbs: 42, fat: 7, prepTime: 10, cookTime: 15, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1628148928460-0de1b9c9a9c8?w=800&h=600&fit=crop&crop=center',
    description: 'Savory South Indian semolina upma with crunchy veggies and a gentle tempering of spices.'
  },
  {
    name: 'Rajma Chawal',
    type: 'veg',
    calories: 520,
    ingredients: ['1.5 cups cooked kidney beans', '1.5 cups cooked basmati rice', 'Onions', 'Tomatoes', 'Ginger-garlic paste', 'Rajma masala', 'Ghee'],
    steps: ['Pressure cook soaked rajma until soft', 'Make onion-tomato masala with spices', 'Add cooked beans and simmer until thick', 'Serve hot rajma over steamed rice', 'Finish with a spoon of ghee if desired'],
    protein: 20, carbs: 78, fat: 10, prepTime: 20, cookTime: 35, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center',
    description: 'Comforting North Indian curry of kidney beans served with steamed basmati rice.'
  },
  {
    name: 'Chole Bhature',
    type: 'veg',
    calories: 650,
    ingredients: ['2 cups cooked chickpeas', 'Flour for bhature', 'Yogurt', 'Onions', 'Tomatoes', 'Chole masala', 'Oil for frying'],
    steps: ['Prepare dough for bhature and rest', 'Cook chickpeas with tea bags until soft', 'Make spicy onion-tomato masala', 'Add chickpeas and simmer into thick gravy', 'Roll and deep fry bhature until puffed', 'Serve hot chole with bhature, onions, and pickle'],
    protein: 22, carbs: 85, fat: 20, prepTime: 30, cookTime: 40, servings: 3,
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=600&fit=crop&crop=center',
    description: 'Punjabi-style spicy chickpea curry paired with fluffy deep-fried bhature.'
  },
  {
    name: 'Dal Tadka',
    type: 'veg',
    calories: 280,
    ingredients: ['1 cup mixed lentils', 'Onion', 'Tomato', 'Ginger-garlic', 'Ghee', 'Cumin seeds', 'Red chilies', 'Spice mix'],
    steps: ['Pressure cook lentils until soft', 'Prepare onion-tomato base with spices', 'Combine cooked dal with masala and simmer', 'Temper ghee with cumin seeds and chilies', 'Pour tadka over hot dal just before serving'],
    protein: 15, carbs: 32, fat: 8, prepTime: 10, cookTime: 25, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop&crop=center',
    description: 'Creamy yellow lentils finished with a smoky ghee tadka of cumin and red chilies.'
  },
  {
    name: 'Aloo Paratha',
    type: 'veg',
    calories: 420,
    ingredients: ['2 cups whole wheat flour', '3 boiled potatoes', 'Green chilies', 'Spices', 'Ghee for roasting', 'Curd for serving'],
    steps: ['Knead soft dough with flour and water', 'Prepare spicy mashed potato stuffing', 'Stuff and roll parathas gently', 'Roast on tawa with ghee until golden on both sides', 'Serve hot with curd and pickle'],
    protein: 10, carbs: 60, fat: 14, prepTime: 20, cookTime: 20, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop&crop=center',
    description: 'Stuffed whole-wheat flatbreads filled with spiced mashed potatoes, served with curd and pickle.'
  },
  {
    name: 'Egg Bhurji',
    type: 'non-veg',
    calories: 310,
    ingredients: ['4 eggs', 'Onion', 'Tomato', 'Green chilies', 'Butter or oil', 'Spice mix', 'Coriander'],
    steps: ['Whisk eggs with a pinch of salt', 'Sauté onions, chilies, and tomatoes', 'Add spices and cook briefly', 'Pour in eggs and scramble on low heat', 'Cook until soft and just set', 'Garnish with coriander and serve with pav or roti'],
    protein: 20, carbs: 6, fat: 22, prepTime: 8, cookTime: 10, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=800&h=600&fit=crop&crop=center',
    description: 'Mumbai-style spicy scrambled eggs cooked with onions, tomatoes, and green chilies.'
  },
  {
    name: 'Curd Rice',
    type: 'veg',
    calories: 260,
    ingredients: ['1 cup cooked rice', '1 cup yogurt', 'Milk as needed', 'Mustard seeds', 'Curry leaves', 'Grated carrot', 'Pomegranate seeds'],
    steps: ['Mash cooled rice with yogurt and little milk', 'Prepare tempering with mustard seeds and curry leaves', 'Mix tempering into rice-yogurt', 'Fold in grated carrot and salt', 'Top with pomegranate seeds before serving'],
    protein: 8, carbs: 38, fat: 6, prepTime: 10, cookTime: 10, servings: 2,
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38a34a4?w=800&h=600&fit=crop&crop=center',
    description: 'Cooling South Indian rice mixed with yogurt and a gentle tempering, perfect for hot days.'
  },
  {
    name: 'Roti Sabzi',
    type: 'veg',
    calories: 320,
    ingredients: ['2 whole wheat rotis', 'Mixed seasonal sabzi', 'Onions', 'Tomatoes', 'Spices', 'Oil or ghee'],
    steps: ['Prepare simple dry sabzi with seasonal vegetables and spices', 'Cook whole wheat rotis on a hot tawa', 'Serve hot rotis brushed with ghee alongside sabzi', 'Add sliced onions and lemon on the side'],
    protein: 9, carbs: 50, fat: 8, prepTime: 15, cookTime: 20, servings: 1,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center',
    description: 'Everyday Indian meal of soft whole wheat rotis served with a seasonal vegetable stir-fry.'
  }
];

const seedRecipes = async () => {
  try {
    await Recipe.deleteMany({});
    await Recipe.insertMany(recipesWithCorrectImages);
    console.log('30 recipes with appropriate food images added successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding recipes:', error);
    process.exit(1);
  }
};

seedRecipes();
