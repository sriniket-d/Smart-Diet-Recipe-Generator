import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { Button, Card, Input, Badge } from '../components/ui';
import {
  Flame,
  Activity,
  CalendarDays,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';

const workoutLevels = [
  {
    id: 'light',
    label: 'Light',
    description: '10-20 min walk, light stretching, or yoga.',
  },
  {
    id: 'moderate',
    label: 'Moderate',
    description: '25-40 min brisk walk, cycling, or bodyweight workout.',
  },
  {
    id: 'intense',
    label: 'Intense',
    description: '45-60 min run, HIIT, or strength training (for active users).',
  },
];

const getWorkoutSuggestion = (caloriesPerDay) => {
  if (!caloriesPerDay) return workoutLevels[0];
  if (caloriesPerDay < 100) return workoutLevels[0];
  if (caloriesPerDay < 250) return workoutLevels[1];
  return workoutLevels[2];
};

const CompensationPlan = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [foodName, setFoodName] = useState('');
  const [extraCalories, setExtraCalories] = useState('');
  const [days, setDays] = useState('7');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setPlan(null);

    const extra = Number(extraCalories);
    const totalDays = Number(days);

    if (!extra || !totalDays || extra <= 0 || totalDays <= 0) {
      setError('Please enter valid extra calories and number of days greater than 0.');
      return;
    }

    try {
      setLoading(true);

      const { data } = await API.post('/diet/compensate', {
        extraCalories: extra,
        days: totalDays,
      });

      const caloriesPerDay = data.caloriesPerDay;
      const recommendedRecipes = data.recommendedRecipes || [];
      const dailyCalories = data.userDailyCalories;

      const workout = getWorkoutSuggestion(caloriesPerDay);

      const daysArray = Array.from({ length: totalDays }, (_, index) => ({
        day: index + 1,
        caloriesToReduce: caloriesPerDay,
      }));

      setPlan({
        foodName,
        extraCalories: extra,
        days: totalDays,
        caloriesPerDay,
        dailyCalories,
        recommendedRecipes,
        workout,
        daysArray,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to generate compensation plan. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-heading mb-2">Calorie Compensation Planner</h1>
            <p className="subheading max-w-2xl">
              Enter what you indulged in and we will help you gently balance it out over
              the next few days with smarter meals and activity.
            </p>
          </div>
          <Button
            variant="ghost"
            size="md"
            onClick={() => navigate('/generate-plan')}
            leftIcon={<ArrowLeft className="h-4 w-4" />}
          >
            Back to Diet Plan
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          <Card className="lg:col-span-2" variant="glass">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Input
                  label="Food or Sweet Name"
                  placeholder="e.g., Chocolate cake, Pizza"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                />
                <Input
                  type="number"
                  label="Extra Calories Consumed"
                  placeholder="e.g., 600"
                  value={extraCalories}
                  onChange={(e) => setExtraCalories(e.target.value)}
                />
                <Input
                  type="number"
                  label="Number of Days to Compensate"
                  placeholder="e.g., 7"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  size="lg"
                  variant="gradient"
                  disabled={loading}
                  leftIcon={
                    loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Flame className="h-5 w-5" />
                    )
                  }
                >
                  {loading ? 'Calculating Plan...' : 'Generate Compensation Plan'}
                </Button>
                {user && plan && plan.dailyCalories && (
                  <p className="text-sm text-slate-600">
                    Your estimated daily calorie goal is{' '}
                    <span className="font-semibold">{plan.dailyCalories}</span>{' '}
                    calories.
                  </p>
                )}
              </div>
            </form>
          </Card>

          <Card variant="outline" className="space-y-4">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-6 w-6 text-brand-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">How it works</p>
                <p className="text-xs text-slate-600">
                  We evenly distribute your extra calories across the selected days and
                  recommend lower-calorie recipes and a suitable activity level.
                </p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <p>
                Avoid crash diets. Small, consistent reductions are healthier than extreme
                restrictions.
              </p>
              <p>
                Pair food adjustments with light to moderate activity for best results.
              </p>
              <p>
                Listen to your body and consult a professional for personalized medical
                advice.
              </p>
            </div>
          </Card>
        </div>

        {error && (
          <Card className="mb-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <div className="flex items-center text-red-800">
              <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
              <span>{error}</span>
            </div>
          </Card>
        )}

        {plan && (
          <div className="space-y-10">
            <div className="grid md:grid-cols-3 gap-6">
              <Card variant="outline" className="flex flex-col gap-2">
                <p className="text-sm font-medium text-slate-600">
                  Total Excess Calories
                </p>
                <p className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                  <Flame className="h-6 w-6 text-orange-500" />
                  {plan.extraCalories}
                  <span className="text-base font-normal text-slate-500">cal</span>
                </p>
                {plan.foodName && (
                  <p className="text-xs text-slate-500">
                    From: <span className="font-semibold">{plan.foodName}</span>
                  </p>
                )}
              </Card>

              <Card variant="outline" className="flex flex-col gap-2">
                <p className="text-sm font-medium text-slate-600">
                  Calories to Reduce Per Day
                </p>
                <p className="text-3xl font-bold text-emerald-700 flex items-center gap-2">
                  {plan.caloriesPerDay}
                  <span className="text-base font-normal text-slate-500">cal/day</span>
                </p>
                <p className="text-xs text-slate-500">
                  Spread evenly over {plan.days} day{plan.days > 1 ? 's' : ''}.
                </p>
              </Card>

              <Card variant="outline" className="flex flex-col gap-2">
                <p className="text-sm font-medium text-slate-600">
                  Suggested Workout Level
                </p>
                <div className="flex items-center gap-3">
                  <Activity className="h-6 w-6 text-brand-600" />
                  <div>
                    <p className="text-lg font-semibold text-slate-900 capitalize">
                      {plan.workout.label} Activity
                    </p>
                    <p className="text-xs text-slate-500">
                      {plan.workout.description}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  Day-wise Compensation Plan
                </h2>
                <Badge>Next {plan.days} days</Badge>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plan.daysArray.map((dayInfo) => (
                  <Card key={dayInfo.day} variant="glass" className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-700">
                        Day {dayInfo.day}
                      </p>
                      <span className="inline-flex items-center text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                        -{dayInfo.caloriesToReduce} cal
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Aim to eat about {plan.dailyCalories - plan.caloriesPerDay} calories
                      today.
                    </p>
                    <div className="mt-2 space-y-2">
                      <p className="text-xs font-semibold text-slate-600">
                        Suggested workout:
                      </p>
                      <p className="text-xs text-slate-600 flex items-start gap-2">
                        <Activity className="h-4 w-4 text-brand-600 mt-0.5" />
                        {plan.workout.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {plan.recommendedRecipes && plan.recommendedRecipes.length > 0 && (
              <section className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      Recommended Low-Calorie Recipes
                    </h2>
                    <p className="text-sm text-slate-600">
                      These recipes help you stay within your adjusted daily calorie
                      budget.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-3xl border border-slate-100 bg-white/70 shadow-card">
                  <table className="min-w-full divide-y divide-slate-100">
                    <thead className="bg-slate-50/60">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Recipe
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Calories
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100">
                      {plan.recommendedRecipes.map((recipe) => (
                        <tr key={recipe._id} className="hover:bg-slate-50/80">
                          <td className="px-4 py-3 text-sm font-medium text-slate-800">
                            {recipe.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600 capitalize">
                            {recipe.type}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">
                            {recipe.calories} cal
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompensationPlan;
