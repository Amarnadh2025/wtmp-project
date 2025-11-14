const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User'); // Import other models as needed
const app = express();
app.use(express.json());
app.use(express.static('public')); // Serve frontend

mongoose.connect('mongodb://localhost:27017/hostel', { useNewUrlParser: true, useUnifiedTopology: true });

// Register
app.post('/api/auth/register', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send({ status: 'registered' });
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email, password: req.body.password });
  if (user) res.send({ status: 'logged in', user });
  else res.status(400).send({ error: 'Invalid credentials' });
});

// Add Hostel, Room, APIs for Request, Complaint (repeat as needed)
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
