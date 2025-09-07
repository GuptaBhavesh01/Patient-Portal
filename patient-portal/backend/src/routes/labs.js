const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const LabTest = require('../models/LabTest');


// Add lab test
router.post('/', auth, async (req, res) => {
const { name, results, units, date, lab } = req.body;
const labTest = new LabTest({ patient: req.user._id, name, results, units, date, lab, createdBy: req.user._id });
// basic flagging example
if (results && results['glucose'] && results['glucose'] > 200) {
labTest.flagged = true;
labTest.flaggedReasons.push('High glucose');
}
await labTest.save();
res.json(labTest);
});


// list for patient
router.get('/', auth, async (req, res) => {
const tests = await LabTest.find({ patient: req.user._id }).sort({ date: -1 });
res.json(tests);
});


module.exports = router;