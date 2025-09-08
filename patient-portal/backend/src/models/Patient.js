const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fullName: { type: String, required: true },
    parentsName: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, required: true },
    mobile: { type: String, required: true },
    age: { type: Number, required: true },
    address: { type: String, required: true },
    email: { type: String, unique: true, sparse: true }, // optional & unique
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);
