import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { recipeAPI } from '../utils/api';
import { Heart, Clock, Flame, Utensils, X } from 'lucide-react';
import { Card, Badge, Button } from './ui';

const RecipeCard = ({ recipe, onUpdate }) => {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(
    user?.favoriteRecipes?.some(fav => fav === recipe._id) || false
  );
  const [showDetails, setShowDetails] = useState(false);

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

  const toggleFavorite = async () => {
    if (!user) {
      alert('Please login to add favorites');
      return;
    }

    try {
      if (isFavorite) {
        await recipeAPI.removeFromFavorites(recipe._id);
      } else {
        await recipeAPI.addToFavorites(recipe._id);
      }
      setIsFavorite(!isFavorite);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <>
      <Card className="group hover:scale-[1.02] transition-all duration-300 overflow-hidden p-0">
        {/* Recipe Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={recipe.imageUrl || 'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=800&h=600&fit=crop&crop=center'}
            alt={recipe.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <button
            onClick={toggleFavorite}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${
              isFavorite
                ? 'bg-red-500/90 text-white hover:bg-red-600/90'
                : 'bg-white/90 text-slate-600 hover:text-red-600 hover:bg-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Recipe Content */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-700 transition-colors line-clamp-2">
              {recipe.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <Badge variant={getTypeVariant(recipe.type)}>
              {getTypeLabel(recipe.type)}
            </Badge>
          </div>

          {recipe.description && (
            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
              {recipe.description}
            </p>
          )}

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="flex items-center text-slate-600">
              <Flame className="h-4 w-4 mr-2 text-orange-500" />
              <span className="text-sm font-medium">{recipe.calories} cal</span>
            </div>
            {recipe.prepTime > 0 && (
              <div className="flex items-center text-slate-600">
                <Clock className="h-4 w-4 mr-2 text-blue-500" />
                <span className="text-sm font-medium">{recipe.prepTime + recipe.cookTime} min</span>
              </div>
            )}
            {recipe.servings > 0 && (
              <div className="flex items-center text-slate-600">
                <Utensils className="h-4 w-4 mr-2 text-green-500" />
                <span className="text-sm font-medium">{recipe.servings} serving{recipe.servings > 1 ? 's' : ''}</span>
              </div>
            )}
          </div>

          <Button
            onClick={() => setShowDetails(!showDetails)}
            variant="secondary"
            className="w-full"
          >
            {showDetails ? 'Hide Details' : 'View Details'}
          </Button>

          <a
            href={`/recipes/${recipe._id}`}
            className="mt-3 block text-center text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            View full recipe page
          </a>
        </div>
      </Card>

      {/* Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-frosted">
            {/* Modal Image */}
            <div className="relative h-64 overflow-hidden rounded-t-3xl">
              <img
                src={recipe.imageUrl || 'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=800&h=600&fit=crop&crop=center'}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <button
                onClick={() => setShowDetails(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-slate-600 hover:bg-white transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-slate-900">{recipe.name}</h2>
              </div>

              <div className="mb-6">
                <Badge variant={getTypeVariant(recipe.type)}>
                  {getTypeLabel(recipe.type)}
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-primary-600">{recipe.calories}</p>
                  <p className="text-sm text-gray-600">Calories</p>
                </div>
                {recipe.protein > 0 && (
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-600">{recipe.protein}g</p>
                    <p className="text-sm text-gray-600">Protein</p>
                  </div>
                )}
                {recipe.carbs > 0 && (
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-600">{recipe.carbs}g</p>
                    <p className="text-sm text-gray-600">Carbs</p>
                  </div>
                )}
                {recipe.fat > 0 && (
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-600">{recipe.fat}g</p>
                    <p className="text-sm text-gray-600">Fat</p>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Ingredients</h3>
                <ul className="space-y-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Instructions</h3>
                <ol className="space-y-3">
                  {recipe.steps.map((step, index) => (
                    <li key={index} className="flex">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeCard;
