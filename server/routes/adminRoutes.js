const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getAnalytics, addMentor, getUsers, getAllLogs, removeUser } = require('../controllers/adminController');

router.use(protect);
router.use(authorize('admin'));

router.get('/analytics', getAnalytics);
router.post('/mentor', addMentor);
router.get('/users', getUsers);
router.get('/logs', getAllLogs);
router.delete('/user/:type/:id', removeUser);

module.exports = router;
