const GatePass = require('../models/GatePass');
const GateLog = require('../models/GateLog');
const Student = require('../models/Student');

exports.getApprovals = async (req, res) => {
    try {
        // Find pending gate passes for all students (or assigned ones, assuming all for simplicity)
        const passes = await GatePass.find({ status: 'Pending' }).populate('studentID', 'name rollNumber department');
        res.json(passes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateGatePass = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const gatePass = await GatePass.findByIdAndUpdate(id, { status, approvedBy: req.user.id }, { new: true });
        res.json({ message: `Gate pass ${status}`, gatePass });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getStudentLogs = async (req, res) => {
    try {
        const logs = await GateLog.find({ role: 'Student' })
            .populate('userID', 'name rollNumber')
            .sort({ createdAt: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
