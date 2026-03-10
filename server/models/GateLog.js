const mongoose = require('mongoose');

const gateLogSchema = new mongoose.Schema({
    userID: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'role' },
    role: { type: String, required: true, enum: ['Student', 'Visitor'] },
    entryTime: { type: Date },
    exitTime: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('GateLog', gateLogSchema);
