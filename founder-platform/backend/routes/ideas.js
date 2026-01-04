const express = require('express');
const Idea = require('../models/Idea');

const router = express.Router();

// Get all ideas
router.get('/', async (req, res) => {
  try {
    const ideas = await Idea.find()
      .populate('founder', ['name', 'email'])
      .populate('comments.user', ['name']);
    res.json(ideas);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get idea by ID
router.get('/:id', async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id)
      .populate('founder')
      .populate('comments.user');
    if (!idea) {
      return res.status(404).json({ msg: 'Idea not found' });
    }
    res.json(idea);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Create idea
router.post('/', async (req, res) => {
  try {
    const { title, description, founder, stage, category } = req.body;

    const idea = new Idea({
      title,
      description,
      founder,
      stage,
      category,
    });

    await idea.save();
    res.status(201).json(idea);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Vote on idea
router.put('/:id/vote', async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) {
      return res.status(404).json({ msg: 'Idea not found' });
    }

    idea.votes += 1;
    await idea.save();
    res.json(idea);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Add comment to idea
router.post('/:id/comment', async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) {
      return res.status(404).json({ msg: 'Idea not found' });
    }

    const { text, userId } = req.body;
    idea.comments.push({
      user: userId,
      text,
    });

    await idea.save();
    res.json(idea);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
