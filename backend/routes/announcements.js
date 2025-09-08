const express = require('express');
const Announcement = require('../models/Announcement');
const { authMiddleware, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Get all announcements (for both admin and students)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create announcement (admin only)
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) return res.status(400).json({ error: 'Title and description required' });

  try {
    const announcement = new Announcement({ title, description });
    await announcement.save();
    res.status(201).json(announcement);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update announcement (admin only)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const announcement = await Announcement.findByIdAndUpdate(id, { title, description }, { new: true });
    if (!announcement) return res.status(404).json({ error: 'Announcement not found' });
    res.json(announcement);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete announcement (admin only)
router.delete('/:id', authMiddleware, adminOnly, async (req, res) => {
  const { id } = req.params;

  try {
    await Announcement.findByIdAndDelete(id);
    res.json({ message: 'Announcement deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
