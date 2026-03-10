const express = require('express');
const router = express.Router();
const { loginAdmin, registerAdmin, registerStudent, loginStudent, loginMentor, registerMentor } = require('../controllers/authController');

router.post('/admin/register', registerAdmin);
router.post('/admin/login', loginAdmin);
router.post('/student/register', registerStudent);
router.post('/student/login', loginStudent);
router.post('/mentor/register', registerMentor);
router.post('/mentor/login', loginMentor);

module.exports = router;
