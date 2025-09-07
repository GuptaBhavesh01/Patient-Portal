const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');


// get own profile
router.get('/me', auth, async (req, res) => {
const user = await User.findById(req.user._id).select('-passwordHash');
res.json(user);
});


// update profile
router.put('/me', auth, async (req, res) => {
const updates = req.body;
const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-passwordHash');
res.json(user);
});


module.exports = router;