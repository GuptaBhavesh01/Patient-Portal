const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Appointment = require('../models/Appointment');
const notifications = require('../services/notifications');


// book
router.post('/', auth, async (req, res) => {
const { date, doctor, address, notes } = req.body;
const appt = new Appointment({ patient: req.user._id, date, doctor, address, notes });
await appt.save();
// send reminder (stub)
notifications.scheduleAppointmentReminders(appt);
res.json(appt);
});


// list
router.get('/', auth, async (req, res) => {
const appts = await Appointment.find({ patient: req.user._id }).sort({ date: 1 });
res.json(appts);
});


module.exports = router;