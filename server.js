require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const Message = require('./models/Message');
const Project = require('./models/Project');

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Get all projects (shown in the Projects section)
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 }).lean();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Could not load projects.' });
  }
});

// Save a contact form message (max 5 per 15 minutes per IP)
const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message } = req.body || {};
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');
  if (!name || !message || !emailOk) {
    return res.status(400).json({ error: 'Please fill in name, a valid email and message.' });
  }
  try {
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Could not save your message. Please try again.' });
  }
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    app.listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
