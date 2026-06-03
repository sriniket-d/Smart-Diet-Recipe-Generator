import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Loader2, ArrowLeft, Clock, Flame, Utensils } from 'lucide-react';
import { recipeAPI } from '../utils/api';
import { Card, Badge } from '../components/ui';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const { data } = await recipeAPI.getById(id);
        setRecipe(data);
      } catch (error) {
        console.error('Error fetching recipe:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const getTypeVariant = (type) => {
    switch (type) {
      case 'veg':
        return 'veg';
      case 'non-veg':
        return 'non-veg';
      case 'vegan':
        return 'vegan';
      default:
        return 'default';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'veg':
        return 'VEG';
      case 'non-veg':
        return 'NON-VEG';
      case 'vegan':
        return 'VEGAN';
      default:
        return type;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-brand-600 animate-spin" />
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl font-semibold text-slate-900">Recipe not found</p>
          <Link to="/recipes" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to recipes</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/recipes" className="btn-ghost inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to recipes</span>
          </Link>
        </div>

        <Card variant="glass" className="overflow-hidden p-0">
          <div className="relative h-72 w-full overflow-hidden">
            <img
              src={
                recipe.imageUrl ||
                'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=800&h=600&fit=crop&crop=center'
              }
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-3xl md:text-4xl font-bold text-white max-w-xl">
                {recipe.name}
              </h1>
              <Badge variant={getTypeVariant(recipe.type)} className="bg-white/90 text-slate-900">
                {getTypeLabel(recipe.type)}
              </Badge>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {recipe.description && (
              <p className="text-base text-slate-600 max-w-3xl">{recipe.description}</p>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-1">
                  <Flame className="h-4 w-4 text-orange-500" />
                  <span>Calories</span>
                </p>
                <p className="text-2xl font-semibold text-primary-600">{recipe.calories}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-1">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span>Cook Time</span>
                </p>
                <p className="text-2xl font-semibold text-primary-600">
                  {(recipe.prepTime || 0) + (recipe.cookTime || 0)}
                  <span className="text-base ml-1">min</span>
                </p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-1">
                  <Utensils className="h-4 w-4 text-green-500" />
                  <span>Servings</span>
                </p>
                <p className="text-2xl font-semibold text-primary-600">{recipe.servings}</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-1">
                  <span>Macros</span>
                </p>
                <p className="text-sm text-slate-700">
                  {recipe.protein > 0 && <span className="mr-2">{recipe.protein}g P</span>}
                  {recipe.carbs > 0 && <span className="mr-2">{recipe.carbs}g C</span>}
                  {recipe.fat > 0 && <span>{recipe.fat}g F</span>}
                </p>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-3">Ingredients</h2>
                <ul className="space-y-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start text-sm text-slate-700">
                      <span className="text-brand-600 mr-2">•</span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-3">Steps</h2>
                <ol className="space-y-3">
                  {recipe.steps.map((step, index) => (
                    <li key={index} className="flex text-sm text-slate-700">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RecipeDetails;
