const mongoose = require('mongoose');

const gatePassSchema = new mongoose.Schema({
    studentID: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Mentor' },
    time: { type: Date, default: Date.now },
    used: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('GatePass', gatePassSchema);
