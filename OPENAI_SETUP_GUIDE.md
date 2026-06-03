# OpenAI Recipe Generator - Quick Setup Guide

## 🚀 Getting Started

### Step 1: Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to **API Keys** section
4. Click **"Create new secret key"**
5. Copy your API key (starts with `sk-proj-...`)

**Important:** Keep this key secret! Never commit it to Git.

---

### Step 2: Configure Your Environment

Navigate to the `server` folder and create a `.env` file:

```bash
cd server
```

Create `.env` file with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-diet-recipe
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
OPENAI_API_KEY=sk-proj-your_actual_key_here
```

**Replace** `sk-proj-your_actual_key_here` with your real API key!

---

### Step 3: Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

---

### Step 4: Start the Application

Open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: ...
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

---

### Step 5: Test the AI Recipe Generator

1. Open your browser: `http://localhost:3000`
2. Click **"AI Recipes"** in the navbar
3. Fill in the form:
   - **Diet Type:** Vegetarian
   - **Max Calories:** 500
   - **Recipe Request:** "Paneer Tikka Masala"
4. Click **"Generate AI Recipe"**
5. Wait 3-5 seconds for AI to generate the recipe
6. View the complete recipe with ingredients, steps, and nutrition!

---

## 📝 Example Queries to Try

### Indian Cuisine:
- "Chicken Biryani with aromatic spices"
- "Paneer Butter Masala restaurant style"
- "Masala Dosa with potato filling"
- "Dal Tadka with ghee tempering"
- "Chole Bhature authentic recipe"

### Health-Focused:
- "High protein breakfast under 400 calories"
- "Vegan Buddha bowl with quinoa"
- "Low carb cauliflower rice recipe"
- "Protein smoothie for muscle building"

### Quick Meals:
- "15 minute pasta recipe"
- "Easy breakfast egg sandwich"
- "Quick stir fry vegetables"

---

## 🛠️ Troubleshooting

### Error: "OpenAI API key not configured"

**Solution:**
1. Check if `.env` file exists in `server/` folder
2. Verify `OPENAI_API_KEY=sk-proj-...` is set correctly
3. Restart the backend server (`npm run dev`)

---

### Error: "Invalid OpenAI API key"

**Solution:**
1. Verify your API key is correct (copy it again from OpenAI dashboard)
2. Make sure there are no extra spaces in the `.env` file
3. Try creating a new API key

---

### Error: "Failed to generate AI recipe"

**Possible causes:**
1. **Network issue** - Check your internet connection
2. **API quota exceeded** - Check your OpenAI account usage
3. **Invalid input** - Make sure Recipe Request field is filled

---

### Frontend shows "Failed to fetch"

**Solution:**
1. Ensure backend is running on `http://localhost:5000`
2. Check backend terminal for error messages
3. Verify `OPENAI_API_KEY` is set in backend `.env`

---

## 💰 OpenAI Pricing

### GPT-4o-mini (Recommended)
- **Input:** $0.150 per 1M tokens
- **Output:** $0.600 per 1M tokens
- **Average cost per recipe:** ~$0.001 (less than a penny!)

### Free Trial
- New accounts get **$5 free credit**
- Enough for ~5000 recipe generations
- Perfect for testing and development

### No Daily Limits
Unlike Spoonacular (150/day free), OpenAI has no daily limits - just pay-per-use!

---

## 🔒 Security Best Practices

### ✅ DO:
- Keep `.env` file in `.gitignore`
- Use environment variables for API key
- Never hardcode API keys in code
- Restrict API key permissions on OpenAI dashboard

### ❌ DON'T:
- Commit `.env` file to Git
- Share API keys publicly
- Use API key in frontend code
- Expose API key in client-side JavaScript

---

## 📊 Monitoring Usage

Check your OpenAI usage:
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Navigate to **Usage** section
3. View daily/monthly token usage
4. Set spending limits if needed

---

## 🎯 Feature Highlights

### What the AI Recipe Generator Does:

✅ Generates **custom recipes** based on your requirements
✅ Specializes in **Indian cuisine**
✅ Provides **detailed ingredients** with quantities
✅ Gives **step-by-step instructions**
✅ Includes **nutrition breakdown** (protein, carbs, fat)
✅ Respects **diet preferences** (veg, non-veg, vegan)
✅ Considers **calorie limits**
✅ No external links - everything **displays in-app**

---

## 🆘 Need Help?

### Common Issues:

1. **"Please provide a recipe request"**
   - Fill in the "Recipe Request" field before clicking Generate

2. **Slow generation (10+ seconds)**
   - Normal for detailed recipes
   - AI is processing your request
   - Be patient, quality takes time!

3. **"Failed to parse AI response"**
   - Rare issue with AI response format
   - Just click "Generate" again
   - Different prompt might work better

---

## ✨ Tips for Best Results

### Writing Good Recipe Requests:

**Good Examples:**
- ✅ "Butter Chicken with creamy tomato sauce"
- ✅ "Healthy quinoa salad with vegetables"
- ✅ "Spicy Szechuan noodles"

**Avoid:**
- ❌ "food"
- ❌ "recipe"
- ❌ Single words without context

### Using Filters:

- **Diet Type:** Select specific diet if needed (otherwise choose "Any")
- **Max Calories:** Set if you want calorie-conscious recipes
- **Recipe Request:** Be specific about what you want!

---

## 🎉 You're All Set!

Your OpenAI-powered recipe generator is ready to use. Enjoy creating custom recipes with AI!

**Questions?** Check the `MIGRATION_TO_OPENAI.md` file for technical details.

---

**Happy Cooking! 👨‍🍳👩‍🍳**
