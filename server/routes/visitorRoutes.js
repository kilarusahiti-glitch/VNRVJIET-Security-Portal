const express = require('express');
const router = express.Router();
const { registerVisitor, getVisitorByDate } = require('../controllers/visitorController');

router.post('/register', registerVisitor);
router.get('/', getVisitorByDate);

module.exports = router;
