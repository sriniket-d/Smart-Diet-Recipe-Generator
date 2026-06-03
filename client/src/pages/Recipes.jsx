import { useState, useEffect } from 'react';
import { recipeAPI } from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import { Search, Loader2 } from 'lucide-react';
import { Card, Input } from '../components/ui';

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [maxCalories, setMaxCalories] = useState('');

  useEffect(() => {
    fetchRecipes();
  }, []);

  useEffect(() => {
    filterRecipes();
  }, [searchTerm, category, maxCalories, recipes]);

  const fetchRecipes = async () => {
    try {
      const { data } = await recipeAPI.getAll();
      setRecipes(data);
      setFilteredRecipes(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setLoading(false);
    }
  };

  const filterRecipes = () => {
    let filtered = [...recipes];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((recipe) =>
        recipe.name.toLowerCase().includes(term) ||
        (recipe.description && recipe.description.toLowerCase().includes(term))
      );
    }

    switch (category) {
      case 'veg':
        filtered = filtered.filter((recipe) => recipe.type === 'veg');
        break;
      case 'non-veg':
        filtered = filtered.filter((recipe) => recipe.type === 'non-veg');
        break;
      case 'high-protein':
        filtered = filtered.filter((recipe) => recipe.protein >= 20);
        break;
      case 'low-calorie':
        filtered = filtered.filter((recipe) => recipe.calories <= 350);
        break;
      case 'quick':
        filtered = filtered.filter(
          (recipe) => (recipe.prepTime || 0) + (recipe.cookTime || 0) <= 25
        );
        break;
      default:
        break;
    }

    if (maxCalories) {
      const max = parseInt(maxCalories);
      if (!isNaN(max)) {
        filtered = filtered.filter((recipe) => recipe.calories <= max);
      }
    }

    setFilteredRecipes(filtered);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-12 w-12 text-brand-600 animate-spin" />
          <p className="text-slate-600">Loading delicious recipes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="veggie-corner-tl text-center mb-12">
          <h1 className="section-heading mb-4">Recipe Library</h1>
          <p className="subheading mx-auto">
            Discover healthy and delicious recipes curated for your wellness journey
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <Input
              type="text"
              placeholder="Search recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="h-5 w-5" />}
            />

            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {[
                { id: 'all', label: 'All' },
                { id: 'veg', label: 'Veg' },
                { id: 'non-veg', label: 'Non-Veg' },
                { id: 'high-protein', label: 'High-Protein' },
                { id: 'low-calorie', label: 'Low-Calorie' },
                { id: 'quick', label: 'Quick Meals' },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setCategory(option.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    category === option.id
                      ? 'bg-brand-600 text-white border-brand-600 shadow-card'
                      : 'bg-white/80 text-slate-600 border-slate-200 hover:border-brand-200 hover:text-brand-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <Input
              type="number"
              placeholder="Max Calories"
              value={maxCalories}
              onChange={(e) => setMaxCalories(e.target.value)}
              min="0"
            />
          </div>
        </Card>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} onUpdate={fetchRecipes} />
            ))}
          </div>
        ) : (
          <Card className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No recipes found</h3>
              <p className="text-slate-600">Try adjusting your search criteria or browse all recipes</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Recipes;
