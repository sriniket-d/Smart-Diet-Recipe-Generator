# Smart Diet & Recipe Generator - Frontend

React frontend for the Smart Diet and Recipe Generator application.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Features

### Pages
- **Home** - Landing page with features overview
- **Recipes** - Browse and search recipes
- **Generate Plan** - Get personalized diet recommendations
- **Favorites** - View saved recipes
- **Profile** - Manage user profile and health metrics
- **Login/Register** - Authentication pages

### Components
- **Navbar** - Navigation with responsive design
- **RecipeCard** - Recipe display with details modal
- **AuthContext** - Global authentication state

## Tech Stack

- React 18
- Vite (build tool)
- React Router v6
- Tailwind CSS
- Lucide React (icons)
- Axios (HTTP client)

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── Navbar.jsx
│   └── RecipeCard.jsx
├── context/           # React Context
│   └── AuthContext.jsx
├── pages/             # Route pages
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Profile.jsx
│   ├── Recipes.jsx
│   ├── GeneratePlan.jsx
│   └── Favorites.jsx
├── utils/             # Utilities
│   └── api.js
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Styling

The app uses Tailwind CSS with custom utility classes:
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.input-field` - Input field style
- `.card` - Card container style

## API Integration

API calls are centralized in `src/utils/api.js` using Axios interceptors for authentication.

## Development

The Vite dev server proxies API requests to `http://localhost:5000` (backend).

## Build

```bash
npm run build
```

Output will be in the `dist/` directory, ready for deployment.
