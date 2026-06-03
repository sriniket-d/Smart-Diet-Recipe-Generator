// Calculate BMI
const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  return parseFloat(bmi.toFixed(2));
};

// Calculate BMR using Mifflin-St Jeor Formula
const calculateBMR = (weight, height, age, gender) => {
  let bmr;
  
  if (gender === 'male') {
    bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }
  
  return bmr;
};

// Calculate daily calorie needs based on activity level (assuming moderate activity)
const calculateDailyCalories = (bmr, goal) => {
  const activityMultiplier = 1.55; // Moderate activity (3-5 days/week)
  let tdee = bmr * activityMultiplier;
  
  // Adjust based on goal
  if (goal === 'weight_loss') {
    tdee -= 500; // 500 calorie deficit for weight loss
  } else if (goal === 'weight_gain') {
    tdee += 500; // 500 calorie surplus for weight gain
  }
  
  return Math.round(tdee);
};

// Get BMI category
const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi >= 18.5 && bmi < 25) return 'Normal weight';
  if (bmi >= 25 && bmi < 30) return 'Overweight';
  return 'Obese';
};

module.exports = {
  calculateBMI,
  calculateBMR,
  calculateDailyCalories,
  getBMICategory
};
