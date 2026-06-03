const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  // Run the fixed seed file with proper images
  require('./seed/fixedRecipes');
})
.catch((error) => {
  console.error('MongoDB connection error:', error);
  process.exit(1);
});
