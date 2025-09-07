const mongoose = require('mongoose');


const LabTestSchema = new mongoose.Schema({
patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
name: { type: String, required: true },
results: { type: Object },
units: { type: Object },
date: { type: Date, default: Date.now },
lab: { type: String },
attachments: [{ filename: String, url: String }],
flagged: { type: Boolean, default: false },
flaggedReasons: [String],
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});


module.exports = mongoose.model('LabTest', LabTestSchema);