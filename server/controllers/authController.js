const Student = require('../models/Student');
const Mentor = require('../models/Mentor');
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.registerAdmin = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (email !== 'admin@vnrvjiet.in') {
            return res.status(400).json({ message: 'Only admin@vnrvjiet.in can register' });
        }
        const exists = await Admin.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Admin already registered' });

        const admin = await Admin.create({ name, email, password });
        res.status(201).json({ message: 'Admin registered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email !== 'admin@vnrvjiet.in') {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const admin = await Admin.findOne({ email });
        if (admin && (await admin.comparePassword(password))) {
            const token = generateToken(admin._id, 'admin');
            res.json({ token, admin: { id: admin._id, name: admin.name } });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.registerStudent = async (req, res) => {
    try {
        const { name, rollNumber, department, email, phone, password } = req.body;
        const exists = await Student.findOne({ $or: [{ email }, { rollNumber }] });
        if (exists) return res.status(400).json({ message: 'Student already exists' });

        const student = await Student.create({ name, rollNumber, department, email, phone, password });
        res.status(201).json({ message: 'Student registered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.registerMentor = async (req, res) => {
    try {
        const { name, email, department, password } = req.body;
        if (email !== 'mentor@vnrvjiet.in') {
            return res.status(400).json({ message: 'Only mentor@vnrvjiet.in can register' });
        }
        const exists = await Mentor.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Mentor already registered' });

        const mentor = await Mentor.create({ name, email, department, password });
        res.status(201).json({ message: 'Mentor registered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email });
        if (student && (await student.comparePassword(password))) {
            const token = generateToken(student._id, 'student');
            res.json({ token, student: { id: student._id, name: student.name, rollNumber: student.rollNumber } });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.loginMentor = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email !== 'mentor@vnrvjiet.in') {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const mentor = await Mentor.findOne({ email });
        if (mentor && (await mentor.comparePassword(password))) {
            const token = generateToken(mentor._id, 'mentor');
            res.json({ token, mentor: { id: mentor._id, name: mentor.name } });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
