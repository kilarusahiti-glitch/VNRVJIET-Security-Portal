const Visitor = require('../models/Visitor');
const QRCode = require('qrcode');

exports.registerVisitor = async (req, res) => {
    try {
        const { name, phone, personToMeet, purpose } = req.body;
        const newVisitor = await Visitor.create({
            name, phone, personToMeet, purpose, entryTime: new Date()
        });

        const qrData = JSON.stringify({ type: 'Visitor', id: newVisitor._id });
        const qrCodeDataURL = await QRCode.toDataURL(qrData);
        
        newVisitor.qrCode = qrCodeDataURL;
        await newVisitor.save();

        res.status(201).json({ message: 'Visitor registered', visitor: newVisitor, qrCode: qrCodeDataURL });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getVisitorByDate = async (req, res) => {
    try {
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);
        const visitors = await Visitor.find({ createdAt: { $gte: todayStart } });
        res.json(visitors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
