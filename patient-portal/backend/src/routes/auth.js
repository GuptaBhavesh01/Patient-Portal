const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require("../middleware/auth");

// register
router.post('/register', async (req, res) => {
    try {
        const { email, password, name } = req.body;
        if (!email || !password) return res.status(400).json({ msg: 'Missing fields' });
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User exists' });
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        user = new User({ email, passwordHash, name });
        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});


// login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid creds' });
        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) return res.status(400).json({ msg: 'Invalid creds' });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// face enrollment
router.post("/face-enroll", async (req, res) => {
  try {
    const { userId, image } = req.body; // image is base64 from react-webcam
    if (!userId || !image) {
      return res.status(400).json({ msg: "Missing fields" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: "User not found" });

    user.faceData = image;
    await user.save();

    res.json({ msg: "Face enrolled successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});


// face login
router.post("/face-login", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ msg: "Missing face image" });

    // For demo: just check if any user has faceData (ignores slight mismatch)
    const user = await User.findOne({ faceData: { $exists: true, $ne: null } });
    if (!user) return res.status(400).json({ msg: "Face not recognized" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;