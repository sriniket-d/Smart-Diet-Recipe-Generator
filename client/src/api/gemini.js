import axios from "axios";

export const generateGeminiRecipe = async (diet, calories, query) => {
  try {
    const res = await axios.post("http://localhost:5001/api/gemini/recipe", {
      diet,
      calories,
      query,
    });

    if (res.data.success) {
      return res.data.recipe;
    } else {
      throw new Error(res.data.message || "Failed to generate recipe");
    }

  } catch (err) {
    console.error("Gemini API Error:", err);
    throw new Error(err.response?.data?.message || "Gemini API failed");
  }
};
