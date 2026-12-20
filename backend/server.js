const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

// .env file load karne ke liye
dotenv.config();

// Database connect karne ke liye
connectDB();

const app = express();

// Middlewares
app.use(cors()); // Frontend requests allow karega
app.use(express.json()); // JSON data read karne ke liye

// Test route
app.get('/', (req, res) => {
  res.send('Portfolio API is running...');
});

app.use('/api/auth', authRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});