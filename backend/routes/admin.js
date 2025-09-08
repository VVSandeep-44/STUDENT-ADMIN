const express = require('express');
const User = require('../models/User');
const { authMiddleware, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Get total number of students
router.get('/students/count', authMiddleware, adminOnly, async (req, res) => {
  try {
    const count = await User.countDocuments({ role: 'student' });
    res.json({ totalStudents: count });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
