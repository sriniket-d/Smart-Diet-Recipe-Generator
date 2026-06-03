# ⚡ Groq AI - Quick Start Guide

## 🎯 What You Need

1. **Groq API Key** (free)
2. **5 minutes** setup time
3. **Node.js** installed

---

## 📝 Step-by-Step Setup

### 1️⃣ Get Your Groq API Key

```
🔗 Visit: https://console.groq.com/
📝 Sign up (free)
🔑 Go to "API Keys" → "Create API Key"
📋 Copy your key (starts with gsk_...)
```

---

### 2️⃣ Add API Key to .env

Open `server/.env` and add:

```env
GROQ_API_KEY=gsk_paste_your_key_here
```

**Example:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-diet-recipe
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
GROQ_API_KEY=gsk_abc123xyz789yourkeyhere
```

---

### 3️⃣ Install Dependencies

```bash
# Terminal 1
cd server
npm install

# Terminal 2
cd client
npm install
```

---

### 4️⃣ Start the App

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

---

### 5️⃣ Test It!

1. Open: `http://localhost:3000`
2. Click: **"AI Recipes"**
3. Type: **"Chicken Biryani"**
4. Click: **"Generate AI Recipe"**
5. Wait ~2 seconds
6. 🎉 **Done!**

---

## 💡 Example Queries

Try these:

```
✅ "Paneer Butter Masala"
✅ "Chicken Ghee Roast"
✅ "Masala Dosa with potato filling"
✅ "High protein breakfast"
✅ "Vegan pasta recipe"
```

---

## ⚠️ Common Issues

### "Groq API key not configured"
→ Check `.env` file in `server/` folder
→ Restart backend server

### "Failed to generate recipe"
→ Check internet connection
→ Verify API key is correct
→ Try different recipe query

---

## ✨ Features

✅ **Lightning Fast** - ~2 second generation
✅ **Free Tier** - No credit card needed
✅ **Indian Cuisine Expert** - Authentic recipes
✅ **No Limits** - Generate as many recipes as you want
✅ **High Quality** - Powered by Llama 3 70B

---

## 🔥 That's It!

You're ready to generate amazing recipes with Groq AI!

**Questions?** Check `GROQ_MIGRATION_GUIDE.md` for details.

---

**Happy Cooking! 👨‍🍳**
