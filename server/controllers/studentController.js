const Student = require('../models/Student');
const GatePass = require('../models/GatePass');
const GateLog = require('../models/GateLog');
const QRCode = require('qrcode');

exports.getProfile = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id).select('-password');
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.requestGatePass = async (req, res) => {
    try {
        const { reason } = req.body;
        const gatePass = await GatePass.create({
            studentID: req.user.id,
            reason
        });
        res.status(201).json({ message: 'Gate pass requested successfully', gatePass });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getGatePasses = async (req, res) => {
    try {
        const passes = await GatePass.find({ studentID: req.user.id }).sort({ createdAt: -1 });
        res.json(passes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const logs = await GateLog.find({ userID: req.user.id, role: 'Student' }).sort({ createdAt: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.generateQRCode = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id);
        const qrData = JSON.stringify({ type: 'Student', id: student._id, rollNumber: student.rollNumber });
        const qrCodeDataURL = await QRCode.toDataURL(qrData);
        student.qrCode = qrCodeDataURL;
        await student.save();
        res.json({ qrCode: qrCodeDataURL });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
