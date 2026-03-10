const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getApprovals, updateGatePass, getStudentLogs } = require('../controllers/mentorController');

router.use(protect);
router.use(authorize('mentor'));

router.get('/approvals', getApprovals);
router.put('/gatepass/:id', updateGatePass);
router.get('/logs', getStudentLogs);

module.exports = router;
