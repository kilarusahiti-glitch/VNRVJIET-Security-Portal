const Student = require('../models/Student');
const Mentor = require('../models/Mentor');
const Visitor = require('../models/Visitor');
const GatePass = require('../models/GatePass');
const GateLog = require('../models/GateLog');

exports.getAnalytics = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const totalMentors = await Mentor.countDocuments();
        
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);
        const todayEnd = new Date();
        todayEnd.setHours(23, 59, 59, 999);
        
        const visitorsToday = await Visitor.countDocuments({ createdAt: { $gte: todayStart, $lt: todayEnd } });
        const pendingGatePasses = await GatePass.countDocuments({ status: 'Pending' });

        res.json({ totalStudents, totalMentors, visitorsToday, pendingGatePasses });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addMentor = async (req, res) => {
    try {
        const { name, email, department, password } = req.body;
        const exists = await Mentor.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Mentor already exists' });

        const mentor = await Mentor.create({ name, email, department, password });
        res.status(201).json({ message: 'Mentor added successfully', mentor });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const students = await Student.find().select('-password');
        const mentors = await Mentor.find().select('-password');
        res.json({ students, mentors });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllLogs = async (req, res) => {
    try {
        const studentLogs = await GateLog.find({ role: 'Student' })
            .populate('userID', 'name rollNumber')
            .sort({ createdAt: -1 });
            
        const visitorLogs = await Visitor.find().sort({ createdAt: -1 });

        res.json({ studentLogs, visitorLogs });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.removeUser = async (req, res) => {
    try {
        const { id, type } = req.params;
        if (type === 'student') {
            await Student.findByIdAndDelete(id);
        } else if (type === 'mentor') {
            await Mentor.findByIdAndDelete(id);
        }
        res.json({ message: 'User removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
