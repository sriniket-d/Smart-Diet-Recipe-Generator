# AI Recipe Feature - Spoonacular Integration

## Overview
This feature adds AI-powered recipe suggestions using the Spoonacular API. Users can search for recipes based on diet type, calorie limits, and custom search queries.

## Files Added

### Backend
- **`server/controllers/aiController.js`** - Controller for Spoonacular API integration
- **`server/routes/aiRoutes.js`** - Route definitions for AI endpoints

### Frontend
- **`client/src/pages/AIRecipeGenerator.jsx`** - React component for AI recipe search

### Modified Files
- **`server/server.js`** - Added AI routes
- **`server/.env.example`** - Added SPOONACULAR_API_KEY
- **`server/package.json`** - Added axios dependency
- **`client/src/utils/api.js`** - Added aiAPI methods
- **`client/src/App.jsx`** - Added AI recipe route
- **`client/src/components/Navbar.jsx`** - Added AI Recipes navigation link

## Setup Instructions

### 1. Get Spoonacular API Key
1. Visit https://spoonacular.com/food-api
2. Sign up for a free account
3. Get your API key from the dashboard
4. Free tier includes 150 requests/day

### 2. Configure Backend
Add to your `server/.env` file:
```env
SPOONACULAR_API_KEY=your_actual_api_key_here
```

### 3. Install Dependencies
```bash
cd server
npm install
```

The `axios` package is now required for API calls.

### 4. Start the Application
```bash
# Backend
cd server
npm run dev

# Frontend (in another terminal)
cd client
npm run dev
```

## API Endpoint

### GET /api/ai/recipes

**Query Parameters:**
- `diet` (optional) - Diet type: `veg`, `non-veg`, `vegan`, `any`
- `calories` (optional) - Maximum calories per serving
- `query` (optional) - Search term (e.g., "pasta", "chicken")

**Example Request:**
```
GET /api/ai/recipes?diet=veg&calories=500&query=pasta
```

**Example Response:**
```json
{
  "success": true,
  "totalResults": 5,
  "recipes": [
    {
      "id": 716429,
      "title": "Pasta with Garlic...",
      "image": "https://...",
      "nutrition": {
        "nutrients": [
          {
            "name": "Calories",
            "amount": 450
          },
          {
            "name": "Protein",
            "amount": 15
          }
        ]
      },
      "readyInMinutes": 30,
      "servings": 2
    }
  ]
}
```

## Frontend Usage

### Accessing the Feature
Navigate to: **http://localhost:3000/ai-recipes**

Or click **"AI Recipes"** in the navbar.

### Using the AI Recipe Generator
1. Select diet type (Any, Vegetarian, Non-Vegetarian, Vegan)
2. Enter maximum calories (optional)
3. Enter search query (optional) - e.g., "chicken", "pasta", "salad"
4. Click "Generate AI Recipes"
5. View results with nutrition info
6. Click "View Full Recipe" to see complete instructions on Spoonacular

## Features

### Diet Type Mapping
The system automatically maps your diet types to Spoonacular format:
- `veg` → `vegetarian`
- `vegan` → `vegan`
- `non-veg` → no diet filter
- `any` → no diet filter

### Nutrition Information
Each recipe includes:
- Total calories
- Protein content
- Preparation time
- Number of servings
- Link to full recipe

### Error Handling
- Invalid API key detection
- API quota exceeded warnings
- Network error handling
- User-friendly error messages

## Rate Limits

**Free Tier:**
- 150 requests per day
- 1 request per second

**Recommended:**
- Cache results when possible
- Consider upgrading for production use

## API Cost (Paid Plans)
- **Mega Plan:** $59/month - 5,000 requests/day
- **Ultra Plan:** $119/month - 15,000 requests/day
- **Mega Plus Plan:** $249/month - 50,000 requests/day

## Testing

### Test without API Key
The system will return a helpful error message:
```
"Spoonacular API key not configured. Please add SPOONACULAR_API_KEY to your .env file."
```

### Test with Valid Key
1. Add valid key to `.env`
2. Restart server
3. Navigate to AI Recipes page
4. Try search with: diet=`veg`, calories=`500`, query=`pasta`

## Security Notes

- ✅ API key stored in environment variables (not hardcoded)
- ✅ API key never exposed to frontend
- ✅ Backend acts as proxy to Spoonacular
- ✅ Rate limiting handled by Spoonacular
- ✅ Error responses don't expose sensitive data

## Integration Notes

### Non-Breaking Changes
- All existing features remain unchanged
- New route added separately (`/api/ai`)
- No modifications to existing auth or recipe endpoints
- Frontend adds new page without affecting existing pages
- Navbar updated with new link (non-intrusive)

### Modular Design
- AI controller is completely independent
- Can be disabled by not setting API key
- Easy to remove if needed (just remove aiRoutes import)

## Troubleshooting

### "API key not configured" error
- Ensure `.env` file exists in `server/` directory
- Check `SPOONACULAR_API_KEY` is set correctly
- Restart the backend server

### "Invalid API key" error
- Verify API key is correct
- Check if key is active on Spoonacular dashboard
- Try generating a new key

### "Quota exceeded" error
- You've reached daily limit (150 requests on free tier)
- Wait 24 hours or upgrade plan
- Consider caching results

### No results found
- Try broader search terms
- Increase calorie limit
- Change diet type to "Any"

## Future Enhancements

Potential improvements:
- Save AI recipes to user favorites
- Convert Spoonacular recipes to internal format
- Add more filters (cuisine, ingredients)
- Cache popular searches
- Add recipe recommendations based on user profile
- Meal planning from AI recipes

## Documentation Links

- [Spoonacular API Docs](https://spoonacular.com/food-api/docs)
- [Complex Search Endpoint](https://spoonacular.com/food-api/docs#Search-Recipes-Complex)
- [Pricing Plans](https://spoonacular.com/food-api/pricing)

---

**Created:** November 2025
**Version:** 1.0.0
