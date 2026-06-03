const Recipe = require('../models/Recipe');
const User = require('../models/User');
const { calculateBMR, calculateDailyCalories } = require('../utils/calorieCalculator');

const compensateDiet = async (req, res) => {
  try {
    const { extraCalories, days } = req.body;

    const parsedExtraCalories = Number(extraCalories);
    const parsedDays = Number(days);

    if (!parsedExtraCalories || !parsedDays || parsedDays <= 0 || parsedExtraCalories <= 0) {
      return res.status(400).json({
        message: 'Please provide valid extraCalories and days greater than 0'
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.age || !user.height || !user.weight || !user.gender || !user.goal) {
      return res.status(400).json({
        message: 'Please complete your profile to calculate a compensation plan'
      });
    }

    const bmr = calculateBMR(user.weight, user.height, user.age, user.gender);
    const userDailyCalories = calculateDailyCalories(bmr, user.goal);

    const caloriesPerDay = Math.round(parsedExtraCalories / parsedDays);
    const maxRecipeCalories = userDailyCalories - caloriesPerDay;

    if (maxRecipeCalories <= 0) {
      return res.status(400).json({
        message: 'Compensation target is too aggressive. Increase the number of days or lower the extra calories.'
      });
    }

    const query = {
      calories: { $lte: maxRecipeCalories }
    };

    if (user.dietType && user.dietType !== 'any') {
      query.type = user.dietType;
    }

    const recommendedRecipes = await Recipe.find(query)
      .sort({ calories: 1 })
      .limit(20);

    return res.json({
      caloriesPerDay,
      userDailyCalories,
      maxRecipeCalories,
      recommendedRecipes
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  compensateDiet
};
