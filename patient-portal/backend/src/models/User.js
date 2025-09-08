// const mongoose = require('mongoose');


// const UserSchema = new mongoose.Schema({
// role: { type: String, enum: ['patient','doctor','admin'], default: 'patient' },
// email: { type: String, unique: true, required: true },
// passwordHash: { type: String, required: true },
// name: { type: String },
// dob: { type: Date },
// gender: { type: String },
// phone: { type: String },
// emergencyContact: { type: String },
// medicalHistory: { type: Object, default: {} },
// createdAt: { type: Date, default: Date.now },
// deleted: { type: Boolean, default: false }
// });


// module.exports = mongoose.model('User', UserSchema);
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  passwordHash: String,
  faceData: {
    type: String, // can store embedding JSON or image base64
    default: null,
  },
});

module.exports = mongoose.model("User", UserSchema);
