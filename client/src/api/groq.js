import axios from 'axios';

const API_URL = 'http://localhost:5001/api/groq';

export const generateGroqRecipe = async (diet, calories, query) => {
  try {
    const response = await axios.post(`${API_URL}/recipe`, {
      diet,
      calories,
      query
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default {
  generateGroqRecipe
};
