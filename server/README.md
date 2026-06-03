# Smart Diet & Recipe Generator - Backend

Express.js backend API for the Smart Diet and Recipe Generator application.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from example:
```bash
cp .env.example .env
```

3. Configure your `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-diet-recipe
JWT_SECRET=your_secure_secret_key
NODE_ENV=development
```

4. Start MongoDB:
```bash
# If using local MongoDB
mongod
```

5. (Optional) Seed sample recipes:
```bash
node seed/seedRecipes.js
```

6. Start the server:
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

## API Routes

### Auth Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)
- `GET /health-metrics` - Get BMI, BMR, daily calories (protected)

### Recipe Routes (`/api/recipes`)
- `GET /` - Get all recipes (with filters)
- `GET /:id` - Get single recipe
- `POST /` - Create recipe (protected)
- `PUT /:id` - Update recipe (protected)
- `DELETE /:id` - Delete recipe (protected)
- `GET /recommend` - Get recommended recipes (protected)
- `GET /favorites` - Get user's favorite recipes (protected)
- `POST /:id/favorite` - Add recipe to favorites (protected)
- `DELETE /:id/favorite` - Remove from favorites (protected)

## Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  age: Number,
  height: Number (cm),
  weight: Number (kg),
  gender: String (male/female/other),
  goal: String (weight_loss/weight_gain/maintain),
  dietType: String (veg/non-veg/vegan/any),
  favoriteRecipes: [RecipeId]
}
```

### Recipe Model
```javascript
{
  name: String,
  type: String (veg/non-veg/vegan),
  calories: Number,
  ingredients: [String],
  steps: [String],
  protein: Number,
  carbs: Number,
  fat: Number,
  prepTime: Number,
  cookTime: Number,
  servings: Number,
  imageUrl: String,
  createdBy: UserId
}
```

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - CORS middleware
- **express-validator** - Request validation
- **nodemon** - Development auto-reload
