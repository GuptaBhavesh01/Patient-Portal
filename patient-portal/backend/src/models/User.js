const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
role: { type: String, enum: ['patient','doctor','admin'], default: 'patient' },
email: { type: String, unique: true, required: true },
passwordHash: { type: String, required: true },
name: { type: String },
dob: { type: Date },
gender: { type: String },
phone: { type: String },
emergencyContact: { type: String },
medicalHistory: { type: Object, default: {} },
createdAt: { type: Date, default: Date.now },
deleted: { type: Boolean, default: false }
});


module.exports = mongoose.model('User', UserSchema);