import { useState } from 'react';
import { generateGeminiRecipe } from '../api/gemini';
import { Sparkles, Search, Loader2, Flame, Clock, ChefHat, Utensils, AlertCircle } from 'lucide-react';
import { Button, Card, Input, Badge } from '../components/ui';

const AIRecipeGenerator = () => {
  const [formData, setFormData] = useState({
    diet: 'any',
    calories: '',
    query: ''
  });
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setRecipe(null);

    // Validate query input
    if (!formData.query || formData.query.trim() === '') {
      setError('Please enter a recipe request (e.g., "Chicken Biryani" or "healthy breakfast")');
      setLoading(false);
      return;
    }

    try {
      const recipe = await generateGeminiRecipe(
        formData.diet,
        formData.calories,
        formData.query
      );
      setRecipe(recipe);
    } catch (err) {
      console.error('Gemini Recipe Error:', err);
      setError(err.message || 
        'Failed to generate recipe with Gemini AI. Please check your API configuration and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="veggie-hero text-center mb-12">
          <h1 className="section-heading mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-10 w-10 text-brand-600" />
            AI Recipe Generator
          </h1>
          <p className="subheading mx-auto">
            Generate personalized recipes using artificial intelligence powered by Google's Gemini
          </p>
        </div>

        {/* Search Form */}
        <Card className="mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Diet Type
                </label>
                <select
                  name="diet"
                  value={formData.diet}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="any">Any</option>
                  <option value="veg">Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                  <option value="vegan">Vegan</option>
                </select>
              </div>

              <Input
                type="number"
                name="calories"
                label="Max Calories"
                placeholder="e.g., 500"
                value={formData.calories}
                onChange={handleChange}
              />

              <Input
                type="text"
                name="query"
                label="Recipe Request"
                placeholder="e.g., Chicken Biryani"
                value={formData.query}
                onChange={handleChange}
                leftIcon={<Search className="h-5 w-5" />}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              size="lg"
              variant="gradient"
              className="w-full"
              leftIcon={loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            >
              {loading ? 'Generating Recipe...' : 'Generate Recipe'}
            </Button>
          </form>
        </Card>

        {/* Error Display */}
        {error && (
          <Card className="mb-8 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <div className="flex items-center text-red-800">
              <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
              <span>{error}</span>
            </div>
          </Card>
        )}

        {/* Recipe Display */}
        {recipe && (
          <Card className="veggie-section">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">{recipe.name}</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="brand">
                  <Flame className="h-3 w-3 mr-1" />
                  {recipe.calories} cal
                </Badge>
                {recipe.prepTime && (
                  <Badge variant="success">
                    <Clock className="h-3 w-3 mr-1" />
                    {recipe.prepTime} min prep
                  </Badge>
                )}
                {recipe.cookTime && (
                  <Badge variant="warning">
                    <ChefHat className="h-3 w-3 mr-1" />
                    {recipe.cookTime} min cook
                  </Badge>
                )}
                {recipe.servings && (
                  <Badge variant="default">
                    <Utensils className="h-3 w-3 mr-1" />
                    {recipe.servings} servings
                  </Badge>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Ingredients */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Ingredients</h3>
                <ul className="space-y-2">
                  {recipe.ingredients?.map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-brand-600 mr-2 mt-1">•</span>
                      <span className="text-slate-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nutrition */}
              {recipe.nutrition && (
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Nutrition</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-slate-50 rounded-2xl">
                      <p className="text-2xl font-bold text-brand-600">{recipe.nutrition.protein}g</p>
                      <p className="text-sm text-slate-600">Protein</p>
                    </div>
                    <div className="text-center p-3 bg-slate-50 rounded-2xl">
                      <p className="text-2xl font-bold text-brand-600">{recipe.nutrition.carbs}g</p>
                      <p className="text-sm text-slate-600">Carbs</p>
                    </div>
                    <div className="text-center p-3 bg-slate-50 rounded-2xl">
                      <p className="text-2xl font-bold text-brand-600">{recipe.nutrition.fat}g</p>
                      <p className="text-sm text-slate-600">Fat</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Instructions</h3>
              <ol className="space-y-4">
                {recipe.steps?.map((step, index) => (
                  <li key={index} className="flex">
                    <span className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-4 mt-1">
                      {index + 1}
                    </span>
                    <span className="text-slate-700 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AIRecipeGenerator;
