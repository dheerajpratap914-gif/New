const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/founderhub')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/auth', require('../routes/auth'));
app.use('/api/projects', require('../routes/projects'));
app.use('/api/ideas', require('../routes/ideas'));
app.use('/api/contact', require('../routes/contact'));
app.use('/api/jobs', require('../routes/jobs'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Signup endpoint for frontend
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, userType } = req.body;
    // This would typically create a user in DB
    // For now, just acknowledge the signup
    res.status(201).json({ 
      msg: 'Signup received', 
      user: { name, email, userType } 
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
