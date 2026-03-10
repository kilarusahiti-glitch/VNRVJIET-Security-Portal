const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    personToMeet: { type: String, required: true },
    purpose: { type: String, required: true },
    entryTime: { type: Date, default: null },
    exitTime: { type: Date, default: null },
    qrCode: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Visitor', visitorSchema);
