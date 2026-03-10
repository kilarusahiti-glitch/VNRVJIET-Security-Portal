const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getProfile, requestGatePass, getGatePasses, getHistory, generateQRCode } = require('../controllers/studentController');

router.use(protect);
router.use(authorize('student'));

router.get('/profile', getProfile);
router.post('/gatepass', requestGatePass);
router.get('/gatepass', getGatePasses);
router.get('/history', getHistory);
router.get('/qrcode', generateQRCode);

module.exports = router;
