import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { recipeAPI, authAPI } from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import { Sparkles, TrendingUp, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card } from '../components/ui';

const GeneratePlan = () => {
  const { user } = useAuth();
  const [healthMetrics, setHealthMetrics] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHealthMetrics();
  }, []);

  const fetchHealthMetrics = async () => {
    try {
      const { data } = await authAPI.getHealthMetrics();
      setHealthMetrics(data);
    } catch (error) {
      if (error.response?.status === 400) {
        setError('Please complete your profile to generate a diet plan');
      }
    }
  };

  const generatePlan = async () => {
    setLoading(true);
    setError('');
    
    try {
      const { data } = await recipeAPI.getRecommended();
      setRecommendations(data.recommendedRecipes);
      setHealthMetrics({
        ...healthMetrics,
        dailyCalories: data.dailyCalories,
        caloriesPerMeal: data.caloriesPerMeal
      });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to generate plan');
    }
    
    setLoading(false);
  };

  if (!user?.age || !user?.height || !user?.weight || !user?.gender || !user?.goal) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="text-center bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Complete Your Profile
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              To generate a personalized diet plan, please complete your profile with age, height, weight, gender, and health goals.
            </p>
            <Button as={Link} to="/profile" size="lg">
              Complete Profile
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="veggie-corner-br text-center mb-12">
          <h1 className="section-heading mb-4">Smart Diet Plan Generator</h1>
          <p className="subheading mx-auto">
            Get personalized recipe recommendations based on your health goals and preferences
          </p>
        </div>

        {/* Health Metrics Dashboard */}
        {healthMetrics && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-900 font-semibold">BMI</span>
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-blue-900 mb-1">{healthMetrics.bmi}</p>
              <p className="text-sm text-blue-700">{healthMetrics.bmiCategory}</p>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-50 to-green-100 border-emerald-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-emerald-900 font-semibold">Daily Calories</span>
                <Sparkles className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="text-3xl font-bold text-emerald-900 mb-1">{healthMetrics.dailyCalories}</p>
              <p className="text-sm text-emerald-700">calories/day</p>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-purple-900 font-semibold">Per Meal</span>
                <Sparkles className="h-5 w-5 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-purple-900 mb-1">
                {healthMetrics.caloriesPerMeal || Math.round(healthMetrics.dailyCalories / 3)}
              </p>
              <p className="text-sm text-purple-700">calories</p>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-orange-900 font-semibold">Goal</span>
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
              <p className="text-lg font-bold text-orange-900 capitalize mb-1">
                {healthMetrics.goal?.replace('_', ' ')}
              </p>
              <p className="text-sm text-orange-700">{healthMetrics.dietType || 'any'}</p>
            </Card>
          </div>
        )}

        {/* Generate / Compensation Actions */}
        <div className="text-center mb-12 space-y-4">
          <Button
            onClick={generatePlan}
            disabled={loading}
            size="xl"
            variant="gradient"
            leftIcon={loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
          >
            {loading ? 'Generating Plan...' : 'Generate My Diet Plan'}
          </Button>

          <Button
            as={Link}
            to="/compensation-plan"
            size="lg"
            variant="secondary"
          >
            Compensate Extra Calories
          </Button>
        </div>

        {error && (
          <Card className="mb-8 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <div className="flex items-center text-red-800">
              <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
              <span>{error}</span>
            </div>
          </Card>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Your Recommended Recipes
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                These recipes fit within your daily calorie goal of {healthMetrics.dailyCalories} calories.
                Each meal should be around {healthMetrics.caloriesPerMeal || Math.round(healthMetrics.dailyCalories / 3)} calories.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendations.map((recipe) => (
                <RecipeCard key={recipe._id} recipe={recipe} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratePlan;
