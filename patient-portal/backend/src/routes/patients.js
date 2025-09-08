const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");
const authMiddleware = require("../middleware/auth"); // JWT auth middleware

// POST /patients/info — create patient info
router.post("/info", authMiddleware, async (req, res) => {
  try {
    const { fullName, parentsName, dob, gender, mobile, age, address, email } = req.body;

    // Validate required fields
    if (!fullName || !parentsName || !dob || !gender || !mobile || !age || !address) {
      return res.status(400).json({ msg: "All fields except email are required." });
    }

    // Check for duplicate email if email is provided
    if (email) {
      const existing = await Patient.findOne({ email });
      if (existing) return res.status(400).json({ msg: "Email already in use." });
    }

    // Create patient
    const patient = new Patient({
      user: req.user.id, // match schema field
      fullName,
      parentsName,
      dob,
      gender,
      mobile,
      age,
      address,
      email: email || undefined, // optional
    });

    await patient.save();
    res.status(201).json({ msg: "Patient info saved successfully.", patient });
  } catch (err) {
    console.error(err);
    // handle duplicate email errors from DB just in case
    if (err.code === 11000 && err.keyPattern?.email) {
      return res.status(400).json({ msg: "Email already exists." });
    }
    res.status(500).json({ msg: "Server error." });
  }
});

// GET /patients/me — get patient info for logged-in user
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.user.id });
    if (!patient) return res.status(404).json({ msg: "Patient not found." });
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error." });
  }
});

module.exports = router;
