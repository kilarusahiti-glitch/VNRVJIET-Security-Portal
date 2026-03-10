const Student = require('../models/Student');
const GatePass = require('../models/GatePass');
const GateLog = require('../models/GateLog');
const Visitor = require('../models/Visitor');

exports.scanQRCode = async (req, res) => {
    try {
        const { qrData } = req.body; // expecting JSON stringified object: { type: 'Student', id: '..'}
        let parsedData;
        
        try {
            parsedData = JSON.parse(qrData);
        } catch(e) {
            return res.status(400).json({ message: 'Invalid QR Code' });
        }

        if (parsedData.type === 'Student') {
            const student = await Student.findById(parsedData.id);
            if (!student) return res.status(404).json({ message: 'Student not found' });

            // Check if there is an approved gate pass (valid today)
            // Simplified check: Any approved gate pass that hasn't been used yet
            const gatePass = await GatePass.findOne({ studentID: student._id, status: 'Approved', used: false });
            
            if (!gatePass) {
                return res.status(403).json({ message: 'Gate pass not approved or not found' });
            }

            // Mark a log entry
            // Check if there's a recent entry to mark exit, or vice versa
            // For simplicity, we just log Entry time if no unresolved log, otherwise mark Exit
            let log = await GateLog.findOne({ userID: student._id, role: 'Student', exitTime: null });
            let isEntry = false;
            
            if (log) {
                log.exitTime = new Date();
                await log.save();
                
                // If it's exit on a gate pass
                gatePass.used = true;
                await gatePass.save();
            } else {
                log = await GateLog.create({
                    userID: student._id,
                    role: 'Student',
                    entryTime: new Date()
                });
                isEntry = true;
            }

            res.json({
                message: 'Student Verified',
                action: isEntry ? 'Entry recorded' : 'Exit recorded',
                student: { name: student.name, department: student.department, rollNumber: student.rollNumber }
            });
            
        } else if (parsedData.type === 'Visitor') {
            const visitor = await Visitor.findById(parsedData.id);
            if (!visitor) return res.status(404).json({ message: 'Visitor not found' });
            
            let log = await GateLog.findOne({ userID: visitor._id, role: 'Visitor', exitTime: null });
            let isEntry = false;
            if(log) {
                log.exitTime = new Date();
                await log.save();
                visitor.exitTime = new Date();
                await visitor.save();
            } else {
                log = await GateLog.create({
                    userID: visitor._id,
                    role: 'Visitor',
                    entryTime: new Date()
                });
                isEntry = true;
            }

            res.json({
                message: 'Visitor Verified',
                action: isEntry ? 'Entry recorded' : 'Exit recorded',
                visitor: { name: visitor.name, personToMeet: visitor.personToMeet }
            });
        } else {
            return res.status(400).json({ message: 'Unknown QR type' });
        }

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
