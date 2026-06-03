import { useState, useEffect } from 'react';
import { recipeAPI } from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import { Heart } from 'lucide-react';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const { data } = await recipeAPI.getFavorites();
      setFavorites(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching favorites:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Heart className="h-8 w-8 text-red-600 mr-3 fill-current" />
        <h1 className="text-3xl font-bold text-gray-900">My Favorite Recipes</h1>
      </div>

      {favorites.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} onUpdate={fetchFavorites} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            No Favorite Recipes Yet
          </h2>
          <p className="text-gray-500 mb-6">
            Start adding recipes to your favorites to see them here
          </p>
          <a href="/recipes" className="btn-primary inline-block">
            Browse Recipes
          </a>
        </div>
      )}
    </div>
  );
};

export default Favorites;
