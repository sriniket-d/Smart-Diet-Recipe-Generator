# Smart Diet and Recipe Generator

A full-stack MERN application that helps users discover personalized meal plans and recipes based on their health goals. The app calculates BMI and daily calorie needs using the Mifflin-St Jeor Formula and recommends recipes that fit within the user's calorie budget.

## Features

### 🔐 User Authentication
- Secure user registration and login
- JWT-based authentication
- Password hashing with bcrypt

### 🍳 Recipe Management
- Browse recipes with filtering options (type, calories, search)
- View detailed recipe information (ingredients, steps, nutrition)
- Add recipes to favorites
- Recipe categories: Vegetarian, Non-Vegetarian, Vegan

### 📊 Smart Diet Generator
- Calculate BMI (Body Mass Index)
- Calculate daily calorie needs using Mifflin-St Jeor Formula
- Support for different health goals:
  - Weight Loss (500 calorie deficit)
  - Weight Gain (500 calorie surplus)
  - Maintain Weight
- Personalized recipe recommendations based on:
  - Daily calorie requirements
  - Diet type preference
  - Health goals

### 💎 User Profile
- Update personal information
- Set health goals and preferences
- View health metrics (BMI, BMR, daily calorie needs)
- Track favorite recipes

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Project Structure

```
Smart-Diet-and-rRecipe-Generator/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React Context (Auth)
│   │   ├── pages/          # Page components
│   │   ├── utils/          # API utilities
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
│
└── server/                  # Express backend
    ├── config/             # Database configuration
    ├── controllers/        # Route controllers
    ├── middleware/         # Auth middleware
    ├── models/             # Mongoose models
    ├── routes/             # API routes
    ├── seed/               # Database seeding
    ├── utils/              # Utility functions
    ├── server.js           # Server entry point
    └── package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-diet-recipe
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. Seed sample recipes (optional):
```bash
node seed/seedRecipes.js
```

6. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Client will run on `http://localhost:3000`

## API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "age": 25,
  "height": 175,
  "weight": 70,
  "gender": "male",
  "goal": "weight_loss",
  "dietType": "veg"
}
```

#### Get Health Metrics
```http
GET /api/auth/health-metrics
Authorization: Bearer {token}
```

### Recipe Endpoints

#### Get All Recipes
```http
GET /api/recipes
Query Parameters:
  - type: veg | non-veg | vegan | any
  - maxCalories: number
  - search: string
```

#### Get Single Recipe
```http
GET /api/recipes/:id
```

#### Create Recipe
```http
POST /api/recipes
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Grilled Chicken Salad",
  "type": "non-veg",
  "calories": 320,
  "ingredients": ["chicken", "lettuce", "tomato"],
  "steps": ["Grill chicken", "Mix ingredients"],
  "protein": 35,
  "carbs": 12,
  "fat": 14,
  "prepTime": 10,
  "cookTime": 15,
  "servings": 1
}
```

#### Get Recommended Recipes
```http
GET /api/recipes/recommend
Authorization: Bearer {token}
```

#### Add to Favorites
```http
POST /api/recipes/:id/favorite
Authorization: Bearer {token}
```

#### Remove from Favorites
```http
DELETE /api/recipes/:id/favorite
Authorization: Bearer {token}
```

#### Get Favorites
```http
GET /api/recipes/favorites
Authorization: Bearer {token}
```

## Calorie Calculation Formulas

### BMI (Body Mass Index)
```
BMI = weight (kg) / [height (m)]²
```

### BMR (Basal Metabolic Rate) - Mifflin-St Jeor Formula

**For Men:**
```
BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
```

**For Women:**
```
BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
```

### TDEE (Total Daily Energy Expenditure)
```
TDEE = BMR × Activity Level (1.55 for moderate activity)
```

### Goal-Based Calorie Adjustment
- **Weight Loss:** TDEE - 500 calories
- **Weight Gain:** TDEE + 500 calories
- **Maintain:** TDEE

## Usage Guide

1. **Sign Up**: Create an account with your email and password
2. **Complete Profile**: Add your age, height, weight, gender, and health goal
3. **Browse Recipes**: Explore the recipe library with filtering options
4. **Generate Diet Plan**: Get personalized recipe recommendations based on your profile
5. **Save Favorites**: Add recipes to your favorites for quick access
6. **Track Progress**: Monitor your BMI and calorie goals in your profile

## Features Breakdown

### User Dashboard
- View BMI and health category
- See daily calorie requirements
- Track BMR (Basal Metabolic Rate)

### Recipe Filters
- Search by name
- Filter by diet type (Veg/Non-Veg/Vegan)
- Filter by maximum calories

### Smart Recommendations
- Automatically calculate meals per day
- Recommend recipes within calorie budget
- Filter by user's diet preference

## Development

### Build for Production

**Frontend:**
```bash
cd client
npm run build
```

**Backend:**
The backend is production-ready. Just ensure environment variables are properly set.

### Environment Variables

**Backend (.env):**
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

## Deployment

### Backend Deployment
1. Deploy to platforms like Heroku, Railway, or Render
2. Set environment variables
3. Ensure MongoDB is accessible (use MongoDB Atlas for cloud)

### Frontend Deployment
1. Build the React app
2. Deploy to Vercel, Netlify, or similar platforms
3. Update API URLs if backend is on different domain

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - feel free to use this project for learning or personal use.

## Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ using the MERN stack
